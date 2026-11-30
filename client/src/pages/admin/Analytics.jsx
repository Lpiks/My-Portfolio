import { useState, useEffect, useCallback } from 'react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import {
    FaChartLine,
    FaUsers,
    FaClock,
    FaProjectDiagram,
    FaExternalLinkAlt,
    FaSyncAlt,
    FaGlobe,
    FaDesktop,
    FaMobileAlt,
    FaTabletAlt,
    FaTrash,
} from 'react-icons/fa';
import DeleteConfirmationModal from '../../components/admin/DeleteConfirmationModal';
import WorldMapChart from '../../components/admin/WorldMapChart';
import CalendarDateFilter, { getLocalTodayStr } from '../../components/admin/CalendarDateFilter';

function formatDuration(sec = 0) {
    if (!sec || sec <= 0) return '0s';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [selectedDate, setSelectedDate] = useState(() => getLocalTodayStr());
    const [clearModalOpen, setClearModalOpen] = useState(false);
    const [ga4Open, setGa4Open] = useState(false);
    const [ga4Loading, setGa4Loading] = useState(false);
    const [ga4Data, setGa4Data] = useState(null);
    const [ga4Range, setGa4Range] = useState('365daysAgo');

    const fetchSummary = useCallback(async (targetPage = page, targetDate = selectedDate) => {
        setLoading(true);
        try {
            const tzOffset = new Date().getTimezoneOffset();
            const dateParam = targetDate ? `&date=${targetDate}&tzOffset=${tzOffset}` : '';
            const res = await api.get(`/api/analytics/summary?page=${targetPage}&limit=15${dateParam}`, { withCredentials: true });
            setData(res.data);
        } catch (err) {
            toast.error('Failed to load visitor analytics');
        } finally {
            setLoading(false);
        }
    }, [page, selectedDate]);

    useEffect(() => {
        fetchSummary(page, selectedDate);
    }, [fetchSummary, page, selectedDate]);

    const handleDateChange = (newDate) => {
        setSelectedDate(newDate);
        setPage(1);
    };

    const fetchGA4 = async (range = ga4Range) => {
        setGa4Loading(true);
        try {
            const res = await api.get(`/api/analytics/ga4?range=${range}`, { withCredentials: true });
            setGa4Data(res.data);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to fetch Google Analytics data');
        } finally {
            setGa4Loading(false);
        }
    };

    const handleFetchGA4 = async () => {
        if (ga4Open && ga4Data) {
            setGa4Open(false);
            return;
        }
        setGa4Open(true);
        await fetchGA4(ga4Range);
    };

    const handleRangeChange = async (newRange) => {
        setGa4Range(newRange);
        await fetchGA4(newRange);
    };

    const handleClearLogs = async () => {
        try {
            await api.delete('/api/analytics/clear', { withCredentials: true });
            toast.success('Visitor logs cleared');
            setClearModalOpen(false);
            fetchSummary();
        } catch {
            toast.error('Failed to clear logs');
        }
    };

    const DeviceIcon = ({ type }) => {
        if (type === 'Mobile') return <FaMobileAlt className="text-accent" />;
        if (type === 'Tablet') return <FaTabletAlt className="text-blue-400" />;
        return <FaDesktop className="text-gray-300" />;
    };

    return (
        <div className="space-y-8">
            <DeleteConfirmationModal
                isOpen={clearModalOpen}
                onClose={() => setClearModalOpen(false)}
                onConfirm={handleClearLogs}
                title="Clear Visitor Logs?"
                message="You are about to permanently delete all recorded visitor telemetry:"
                itemTitle={`${data?.totalVisits || 0} recorded visits`}
            />

            {/* Header Actions */}
            <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold font-heading text-white">Live Visitor Telemetry</h2>
                    <p className="text-xs font-mono text-gray-400 mt-1">
                        Tracks visitor origin, device, referrer, pages/projects checked, and time spent.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <CalendarDateFilter selectedDate={selectedDate} onChange={handleDateChange} />
                    <button
                        type="button"
                        onClick={handleFetchGA4}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors border ${
                            ga4Open
                                ? 'bg-accent text-primary border-accent'
                                : 'bg-accent/15 border-accent/40 text-accent hover:bg-accent hover:text-primary'
                        }`}
                    >
                        <FaChartLine size={12} /> {ga4Open ? 'Hide GA4 Data' : 'View GA4 Data'}
                    </button>
                    <button
                        type="button"
                        onClick={() => fetchSummary(page, selectedDate)}
                        className="flex items-center gap-2 px-4 py-2 bg-secondary border border-glass-border rounded-lg text-sm text-gray-200 hover:border-accent hover:text-accent transition-colors"
                    >
                        <FaSyncAlt className={loading ? 'animate-spin' : ''} size={12} /> Refresh
                    </button>
                    <button
                        type="button"
                        onClick={() => setClearModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-300 hover:bg-red-500/20 transition-colors"
                    >
                        <FaTrash size={12} /> Clear Logs
                    </button>
                    <a
                        href="https://analytics.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors text-sm text-gray-300 hover:text-white"
                    >
                        Google Analytics <FaExternalLinkAlt size={11} />
                    </a>
                </div>
            </div>

            {/* Google Analytics 4 Embedded Panel */}
            {ga4Open && (
                <div className="bg-secondary border border-accent/30 rounded-2xl p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-glass-border pb-4">
                        <div>
                            <h3 className="text-lg font-bold font-heading text-white">
                                Google Analytics 4 — Live Property Report
                            </h3>
                            <p className="text-xs font-mono text-gray-400">
                                Property ID: {ga4Data?.propertyId || '517131252'}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            {[
                                { id: '7daysAgo', label: '7 Days' },
                                { id: '30daysAgo', label: '30 Days' },
                                { id: '365daysAgo', label: 'Last Year' },
                            ].map((r) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => handleRangeChange(r.id)}
                                    className={`px-3 py-1 rounded-full text-xs font-mono border transition-colors ${
                                        ga4Range === r.id
                                            ? 'bg-accent text-primary border-accent font-bold'
                                            : 'bg-primary/60 text-gray-300 border-glass-border hover:border-white/30'
                                    }`}
                                >
                                    {r.label}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => setGa4Open(false)}
                                className="text-xs font-mono text-gray-400 hover:text-white ml-2"
                            >
                                Close
                            </button>
                        </div>
                    </div>

                    {ga4Loading ? (
                        <p className="text-sm font-mono text-accent py-4">Querying Google Analytics Data API...</p>
                    ) : !ga4Data?.configured ? (
                        <div className="bg-primary/60 border border-amber-500/30 rounded-xl p-5 space-y-2 text-xs">
                            <p className="font-bold text-amber-300 font-mono">
                                GA4 Service Account Not Configured Yet
                            </p>
                            <p className="text-gray-300 leading-relaxed">
                                To pull GA4 metrics directly here without opening analytics.google.com, create a Service Account in Google Cloud Console (enable <strong>Google Analytics Data API</strong>), grant its email <strong>Viewer</strong> access in GA4 Admin → Property Access Management, and add these 3 keys to <code className="text-accent">server/.env</code>:
                            </p>
                            <pre className="bg-black/50 p-3 rounded-lg font-mono text-[11px] text-emerald-300 overflow-x-auto">
{`GA4_PROPERTY_ID=${ga4Data?.propertyId || '517131252'}
GA4_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GA4_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"`}
                            </pre>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                                <div className="bg-primary/50 border border-glass-border rounded-xl p-4">
                                    <p className="text-[11px] font-mono text-gray-400">ACTIVE USERS</p>
                                    <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{ga4Data.metrics?.activeUsers ?? 0}</p>
                                </div>
                                <div className="bg-primary/50 border border-glass-border rounded-xl p-4">
                                    <p className="text-[11px] font-mono text-gray-400">PAGEVIEWS</p>
                                    <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{ga4Data.metrics?.screenPageViews ?? 0}</p>
                                </div>
                                <div className="bg-primary/50 border border-glass-border rounded-xl p-4">
                                    <p className="text-[11px] font-mono text-gray-400">EVENTS</p>
                                    <p className="text-2xl font-bold font-mono text-accent mt-1 tabular-nums">{ga4Data.metrics?.eventCount ?? 0}</p>
                                </div>
                                <div className="bg-primary/50 border border-glass-border rounded-xl p-4">
                                    <p className="text-[11px] font-mono text-gray-400">AVG SESSION</p>
                                    <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{formatDuration(ga4Data.metrics?.avgSessionDuration || 0)}</p>
                                </div>
                                <div className="bg-primary/50 border border-glass-border rounded-xl p-4">
                                    <p className="text-[11px] font-mono text-gray-400">BOUNCE RATE</p>
                                    <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{ga4Data.metrics?.bounceRate ?? 0}%</p>
                                </div>
                            </div>

                            <WorldMapChart data={ga4Data.topCountries || []} metricLabel="Active Users" />

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="bg-primary/40 border border-glass-border rounded-xl p-4 space-y-3">
                                    <p className="text-xs font-mono text-gray-400 uppercase">Views by Page</p>
                                    {(() => {
                                        const maxP = Math.max(1, ...(ga4Data.topPages || []).map((p) => p.views));
                                        return ga4Data.topPages?.map((p) => (
                                            <div key={`${p.path}-${p.title}`} className="space-y-1">
                                                <div className="flex justify-between text-xs font-mono gap-2">
                                                    <span className="text-gray-200 truncate">{p.title || p.path}</span>
                                                    <span className="text-accent font-bold tabular-nums shrink-0">{p.views}</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-400 rounded-full" style={{ width: `${Math.round((p.views / maxP) * 100)}%` }} />
                                                </div>
                                            </div>
                                        ));
                                    })()}
                                </div>

                                <div className="bg-primary/40 border border-glass-border rounded-xl p-4 space-y-3">
                                    <p className="text-xs font-mono text-gray-400 uppercase">Sessions by Channel</p>
                                    {(() => {
                                        const maxC = Math.max(1, ...(ga4Data.channels || []).map((ch) => ch.sessions));
                                        return ga4Data.channels?.map((ch) => (
                                            <div key={ch.channel} className="space-y-1">
                                                <div className="flex justify-between text-xs font-mono">
                                                    <span className="text-gray-200 truncate">{ch.channel}</span>
                                                    <span className="text-amber-400 font-bold tabular-nums">{ch.sessions}</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.round((ch.sessions / maxC) * 100)}%` }} />
                                                </div>
                                            </div>
                                        ));
                                    })()}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                <div className="bg-secondary p-6 rounded-2xl border border-glass-border">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                            <FaChartLine size={20} />
                        </div>
                        <span className="text-xs text-gray-500 font-mono">TOTAL PAGEVIEWS</span>
                    </div>
                    <h3 className="text-4xl font-bold font-mono text-white tabular-nums">
                        {loading ? '...' : data?.totalVisits ?? 0}
                    </h3>
                    <p className="text-xs text-accent font-mono mt-2 tabular-nums">
                        {data?.visitsToday ?? 0} today
                    </p>
                </div>

                <div className="bg-secondary p-6 rounded-2xl border border-glass-border">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                            <FaUsers size={20} />
                        </div>
                        <span className="text-xs text-gray-500 font-mono">UNIQUE SESSIONS</span>
                    </div>
                    <h3 className="text-4xl font-bold font-mono text-white tabular-nums">
                        {loading ? '...' : data?.uniqueSessions ?? 0}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-2">Distinct browser sessions</p>
                </div>

                <div className="bg-secondary p-6 rounded-2xl border border-glass-border">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                            <FaClock size={20} />
                        </div>
                        <span className="text-xs text-gray-500 font-mono">AVG. TIME ON PAGE</span>
                    </div>
                    <h3 className="text-4xl font-bold font-mono text-white tabular-nums">
                        {loading ? '...' : formatDuration(data?.avgDurationSeconds || 0)}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-2">Measured via beacon</p>
                </div>

                <div className="bg-secondary p-6 rounded-2xl border border-glass-border">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                            <FaProjectDiagram size={20} />
                        </div>
                        <span className="text-xs text-gray-500 font-mono">CASE STUDIES</span>
                    </div>
                    <h3 className="text-4xl font-bold font-mono text-white tabular-nums">
                        {loading ? '...' : data?.projectViewsCount ?? 0}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-2">Project detail views</p>
                </div>
            </div>

            {/* Interactive World Map & Country Breakdown */}
            <WorldMapChart data={data?.topCountries || []} metricLabel="Pageviews" />

            {/* Breakdown Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Viewed Projects */}
                <div className="bg-secondary border border-glass-border rounded-2xl p-6 space-y-4">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
                        Top Viewed Projects
                    </h3>
                    {!data?.topProjects?.length ? (
                        <p className="text-xs text-gray-500 py-4">No project detail views recorded yet.</p>
                    ) : (
                        <div className="space-y-2.5">
                            {data.topProjects.map((p) => (
                                <div key={p._id} className="flex items-center justify-between gap-3 bg-primary/50 border border-glass-border rounded-xl px-3.5 py-2.5 text-xs">
                                    <span className="text-white font-medium truncate">{p.title || p.path}</span>
                                    <span className="font-mono text-accent font-bold shrink-0 tabular-nums">
                                        {p.views} views
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Top Referrers */}
                <div className="bg-secondary border border-glass-border rounded-2xl p-6 space-y-4">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300">
                        Traffic Sources (Referrers)
                    </h3>
                    {!data?.topReferrers?.length ? (
                        <p className="text-xs text-gray-500 py-4">No referrer data yet.</p>
                    ) : (
                        <div className="space-y-2.5">
                            {data.topReferrers.map((r) => (
                                <div key={r._id || 'Direct'} className="flex items-center justify-between gap-3 bg-primary/50 border border-glass-border rounded-xl px-3.5 py-2.5 text-xs">
                                    <span className="text-gray-200 font-mono truncate">{r._id || 'Direct'}</span>
                                    <span className="font-mono text-blue-400 font-bold shrink-0 tabular-nums">
                                        {r.count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Top Locations & Devices */}
                <div className="bg-secondary border border-glass-border rounded-2xl p-6 space-y-4">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-gray-300 flex items-center gap-2">
                        <FaGlobe className="text-accent" /> Locations &amp; Devices
                    </h3>
                    {!data?.topCountries?.length ? (
                        <p className="text-xs text-gray-500 py-4">No location data yet.</p>
                    ) : (
                        <div className="space-y-2.5">
                            {data.topCountries.map((c) => (
                                <div key={c._id || 'Unknown'} className="flex items-center justify-between gap-3 bg-primary/50 border border-glass-border rounded-xl px-3.5 py-2.5 text-xs">
                                    <span className="text-gray-200 truncate">{c._id || 'Unknown'}</span>
                                    <span className="font-mono text-emerald-400 font-bold shrink-0 tabular-nums">
                                        {c.count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                    {data?.deviceBreakdown?.length > 0 && (
                        <div className="pt-3 border-t border-glass-border flex flex-wrap gap-2">
                            {data.deviceBreakdown.map((d) => (
                                <span key={d._id} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/60 border border-glass-border text-xs font-mono text-gray-300 tabular-nums">
                                    <DeviceIcon type={d._id} /> {d._id}: {d.count}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Live Visitor Activity Table */}
            <div className="bg-secondary border border-glass-border rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-glass-border flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-white">
                        Visitor Activity Log ({data?.pagination?.totalVisits ?? data?.recentVisits?.length ?? 0} Total)
                    </h3>
                    <span className="text-xs font-mono text-gray-400">
                        Disable your own browser tracking in Settings
                    </span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="border-b border-glass-border bg-primary/40 text-gray-400 font-mono uppercase">
                                <th className="py-3 px-4">Time</th>
                                <th className="py-3 px-4">Location &amp; IP</th>
                                <th className="py-3 px-4">Device / Browser</th>
                                <th className="py-3 px-4">Source</th>
                                <th className="py-3 px-4">Page / Project Checked</th>
                                <th className="py-3 px-4 text-right">Duration</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-glass-border">
                            {!data?.recentVisits?.length ? (
                                <tr>
                                    <td colSpan="6" className="py-10 text-center text-gray-500 font-mono">
                                        No visits recorded yet. Open any public page (with Admin Tracking enabled) to test!
                                    </td>
                                </tr>
                            ) : (
                                data.recentVisits.map((v) => (
                                    <tr key={v._id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="py-3 px-4 text-gray-400 font-mono whitespace-nowrap tabular-nums">
                                            {new Date(v.createdAt).toLocaleString()}
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-white font-medium">
                                                {v.city ? `${v.city}, ` : ''}{v.country}
                                            </p>
                                            <p className="text-[11px] font-mono text-gray-500">{v.ip}</p>
                                        </td>
                                        <td className="py-3 px-4 text-gray-300">
                                            <span className="inline-flex items-center gap-1.5">
                                                <DeviceIcon type={v.device} /> {v.os} · {v.browser}
                                            </span>
                                            {v.screen && <p className="text-[11px] font-mono text-gray-500">{v.screen}</p>}
                                        </td>
                                        <td className="py-3 px-4 font-mono text-blue-400">{v.referrer || 'Direct'}</td>
                                        <td className="py-3 px-4 max-w-xs">
                                            <p className="text-white font-medium truncate">{v.pageTitle || v.path}</p>
                                            <p className="text-[11px] font-mono text-accent truncate">{v.path}</p>
                                        </td>
                                        <td className="py-3 px-4 text-right font-mono text-gray-300 tabular-nums whitespace-nowrap">
                                            {formatDuration(v.durationSeconds)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Bar */}
                {data?.pagination && (
                    <div className="p-4 border-t border-glass-border flex flex-wrap items-center justify-between gap-3 bg-primary/30 text-xs font-mono">
                        <span className="text-gray-400 tabular-nums">
                            Page <strong className="text-white">{data.pagination.page}</strong> of{' '}
                            <strong className="text-white">{data.pagination.totalPages}</strong> ·{' '}
                            {data.pagination.totalVisits} total visits
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                disabled={page <= 1 || loading}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                className="px-4 py-1.5 rounded-lg bg-secondary border border-glass-border text-gray-200 hover:border-accent hover:text-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                &larr; Prev
                            </button>
                            <button
                                type="button"
                                disabled={page >= data.pagination.totalPages || loading}
                                onClick={() => setPage((p) => Math.min(data.pagination.totalPages, p + 1))}
                                className="px-4 py-1.5 rounded-lg bg-secondary border border-glass-border text-gray-200 hover:border-accent hover:text-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                Next &rarr;
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Analytics;
