const Visit = require('../models/Visit');
const Project = require('../models/Project');
const { BetaAnalyticsDataClient } = require('@google-analytics/data');

function getClientIp(req) {
    const raw =
        req.headers['x-nf-client-connection-ip'] ||
        req.headers['x-forwarded-for'] ||
        req.socket?.remoteAddress ||
        '';
    const first = String(raw).split(',')[0].trim();
    return first.replace(/^::ffff:/, '') || 'Unknown';
}

function parseUserAgent(ua = '') {
    let device = 'Desktop';
    if (/ipad|tablet/i.test(ua)) device = 'Tablet';
    else if (/mobile|android|iphone|ipod/i.test(ua)) device = 'Mobile';

    let os = 'Other';
    if (/windows/i.test(ua)) os = 'Windows';
    else if (/mac os x|macintosh/i.test(ua)) os = 'macOS';
    else if (/android/i.test(ua)) os = 'Android';
    else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
    else if (/linux/i.test(ua)) os = 'Linux';

    let browser = 'Other';
    if (/edg\//i.test(ua)) browser = 'Edge';
    else if (/opr\//i.test(ua) || /opera/i.test(ua)) browser = 'Opera';
    else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
    else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
    else if (/safari/i.test(ua)) browser = 'Safari';

    return { device, os, browser };
}

function normalizeReferrer(ref) {
    if (!ref) return 'Direct';
    try {
        const u = new URL(ref);
        return u.hostname.replace(/^www\./, '');
    } catch {
        return String(ref).slice(0, 80) || 'Direct';
    }
}

async function resolveGeo(ip) {
    if (!ip || ip === 'Unknown' || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.') || ip.startsWith('10.')) {
        return { country: 'Localhost', region: 'Dev', city: 'Local Machine', isp: 'Loopback' };
    }
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 1500);
        const res = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,regionName,city,isp`, {
            signal: controller.signal,
        });
        clearTimeout(timer);
        if (!res.ok) return { country: 'Unknown', region: '', city: '', isp: '' };
        const data = await res.json();
        if (data.status === 'success') {
            return {
                country: data.country || 'Unknown',
                region: data.regionName || '',
                city: data.city || '',
                isp: data.isp || '',
            };
        }
    } catch {
        // Non-blocking fallback
    }
    return { country: 'Unknown', region: '', city: '', isp: '' };
}

const trackVisit = async (req, res) => {
    try {
        const { sessionId, path, pageTitle, referrer, screen, language } = req.body || {};
        if (!path || typeof path !== 'string') {
            return res.status(400).json({ message: 'Path is required' });
        }

        const ip = getClientIp(req);
        const { device, os, browser } = parseUserAgent(req.headers['user-agent'] || '');
        const cleanReferrer = normalizeReferrer(referrer);

        let projectId = null;
        let resolvedTitle = pageTitle || path;

        const match = path.match(/^\/project\/([a-f0-9]{24})$/i);
        if (match) {
            projectId = match[1];
            const proj = await Project.findById(projectId).select('title').lean();
            if (proj?.title) resolvedTitle = proj.title;
        }

        const geo = await resolveGeo(ip);

        const visit = await Visit.create({
            sessionId: sessionId ? String(sessionId).slice(0, 80) : '',
            ip,
            country: geo.country,
            region: geo.region,
            city: geo.city,
            isp: geo.isp,
            browser,
            os,
            device,
            referrer: cleanReferrer,
            path: path.slice(0, 200),
            pageTitle: String(resolvedTitle).slice(0, 160),
            projectId,
            screen: screen ? String(screen).slice(0, 32) : '',
            language: language ? String(language).slice(0, 24) : '',
        });

        res.status(201).json({ visitId: visit._id });
    } catch (error) {
        console.error('Track visit error:', error.message);
        res.status(500).json({ message: 'Failed to track visit' });
    }
};

const updateDuration = async (req, res) => {
    try {
        const { visitId, durationSeconds } = req.body || {};
        if (!visitId) return res.status(400).json({ message: 'visitId required' });
        const clamped = Math.max(0, Math.min(3600, Math.round(Number(durationSeconds) || 0)));
        await Visit.findByIdAndUpdate(visitId, { $max: { durationSeconds: clamped } });
        res.json({ ok: true });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update duration' });
    }
};

const getAnalyticsSummary = async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query?.page, 10) || 1);
        const limit = Math.max(5, Math.min(50, parseInt(req.query?.limit, 10) || 15));
        const skip = (page - 1) * limit;

        const dateParam = typeof req.query?.date === 'string' ? req.query.date.trim() : '';
        const dateMatch = {};
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
            const [y, m, d] = dateParam.split('-').map(Number);
            const tzOffsetMin = parseInt(req.query?.tzOffset, 10);
            const offsetMs = Number.isFinite(tzOffsetMin) ? tzOffsetMin * 60000 : 0;
            const startUtc = new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0) + offsetMs);
            const endUtc = new Date(Date.UTC(y, m - 1, d, 23, 59, 59, 999) + offsetMs);
            dateMatch.createdAt = { $gte: startUtc, $lte: endUtc };
        }

        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const [
            totalVisits,
            visitsToday,
            uniqueSessionIds,
            avgDurationAgg,
            projectViewsCount,
            topProjects,
            topReferrers,
            topCountries,
            deviceBreakdown,
            recentVisits,
        ] = await Promise.all([
            Visit.countDocuments(dateMatch),
            Visit.countDocuments({ createdAt: { $gte: startOfToday } }),
            Visit.distinct('sessionId', { ...dateMatch, sessionId: { $ne: '' } }),
            Visit.aggregate([
                { $match: { ...dateMatch, durationSeconds: { $gt: 0 } } },
                { $group: { _id: null, avg: { $avg: '$durationSeconds' } } },
            ]),
            Visit.countDocuments({ ...dateMatch, projectId: { $ne: null } }),
            Visit.aggregate([
                { $match: { ...dateMatch, projectId: { $ne: null } } },
                { $group: { _id: '$projectId', title: { $first: '$pageTitle' }, path: { $first: '$path' }, views: { $sum: 1 }, avgDuration: { $avg: '$durationSeconds' } } },
                { $sort: { views: -1 } },
                { $limit: 8 },
            ]),
            Visit.aggregate([
                { $match: dateMatch },
                { $group: { _id: '$referrer', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 8 },
            ]),
            Visit.aggregate([
                { $match: dateMatch },
                { $group: { _id: '$country', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 8 },
            ]),
            Visit.aggregate([
                { $match: dateMatch },
                { $group: { _id: '$device', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
            ]),
            Visit.find(dateMatch).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        ]);

        const totalPages = Math.max(1, Math.ceil(totalVisits / limit));

        res.json({
            totalVisits,
            visitsToday,
            uniqueSessions: uniqueSessionIds.length,
            avgDurationSeconds: Math.round(avgDurationAgg[0]?.avg || 0),
            projectViewsCount,
            topProjects,
            topReferrers,
            topCountries,
            deviceBreakdown,
            recentVisits,
            pagination: { page, limit, totalPages, totalVisits },
        });
    } catch (error) {
        console.error('Analytics summary error:', error.message);
        res.status(500).json({ message: 'Failed to load analytics' });
    }
};

const clearAnalytics = async (req, res) => {
    try {
        await Visit.deleteMany({});
        res.json({ message: 'Analytics logs cleared' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to clear logs' });
    }
};

const getGA4Summary = async (req, res) => {
    const propertyId = process.env.GA4_PROPERTY_ID || '517131252';
    const clientEmail = process.env.GA4_CLIENT_EMAIL;
    const privateKey = process.env.GA4_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const allowedRanges = ['7daysAgo', '30daysAgo', '365daysAgo'];
    const startDate = allowedRanges.includes(req.query?.range) ? req.query.range : '365daysAgo';

    if (!clientEmail || !privateKey) {
        return res.json({
            configured: false,
            propertyId,
            startDate,
            message: 'Add GA4_PROPERTY_ID, GA4_CLIENT_EMAIL, and GA4_PRIVATE_KEY to server/.env to stream live GA4 data here.',
        });
    }

    try {
        const analyticsDataClient = new BetaAnalyticsDataClient({
            credentials: { client_email: clientEmail, private_key: privateKey },
        });

        const [overviewRes, pagesRes, countriesRes, channelsRes] = await Promise.all([
            analyticsDataClient.runReport({
                property: `properties/${propertyId}`,
                dateRanges: [{ startDate, endDate: 'today' }],
                metrics: [
                    { name: 'activeUsers' },
                    { name: 'screenPageViews' },
                    { name: 'eventCount' },
                    { name: 'averageSessionDuration' },
                    { name: 'bounceRate' },
                ],
            }),
            analyticsDataClient.runReport({
                property: `properties/${propertyId}`,
                dateRanges: [{ startDate, endDate: 'today' }],
                dimensions: [{ name: 'pageTitle' }, { name: 'pagePath' }],
                metrics: [{ name: 'screenPageViews' }],
                orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
                limit: 8,
            }),
            analyticsDataClient.runReport({
                property: `properties/${propertyId}`,
                dateRanges: [{ startDate, endDate: 'today' }],
                dimensions: [{ name: 'country' }],
                metrics: [{ name: 'activeUsers' }],
                orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
                limit: 8,
            }),
            analyticsDataClient.runReport({
                property: `properties/${propertyId}`,
                dateRanges: [{ startDate, endDate: 'today' }],
                dimensions: [{ name: 'sessionDefaultChannelGroup' }],
                metrics: [{ name: 'sessions' }],
                orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
                limit: 6,
            }),
        ]);

        const row = overviewRes[0]?.rows?.[0]?.metricValues || [];
        const metrics = {
            activeUsers: Number(row[0]?.value || 0),
            screenPageViews: Number(row[1]?.value || 0),
            eventCount: Number(row[2]?.value || 0),
            avgSessionDuration: Math.round(Number(row[3]?.value || 0)),
            bounceRate: Math.round(Number(row[4]?.value || 0) * 100),
        };

        const topPages = (pagesRes[0]?.rows || []).map((r) => ({
            title: r.dimensionValues?.[0]?.value || '',
            path: r.dimensionValues?.[1]?.value || '/',
            views: Number(r.metricValues?.[0]?.value || 0),
        }));

        const topCountries = (countriesRes[0]?.rows || []).map((r) => ({
            country: r.dimensionValues?.[0]?.value || 'Unknown',
            users: Number(r.metricValues?.[0]?.value || 0),
        }));

        const channels = (channelsRes[0]?.rows || []).map((r) => ({
            channel: r.dimensionValues?.[0]?.value || 'Direct',
            sessions: Number(r.metricValues?.[0]?.value || 0),
        }));

        res.json({ configured: true, propertyId, startDate, metrics, topPages, topCountries, channels });
    } catch (error) {
        console.error('GA4 Data API error:', error.message);
        res.status(500).json({ configured: true, propertyId, startDate, message: error.message });
    }
};

module.exports = { trackVisit, updateDuration, getAnalyticsSummary, clearAnalytics, getGA4Summary };
