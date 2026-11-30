import { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';

const COUNTRY_ALIASES = {
    'united states': 'united states of america',
    'usa': 'united states of america',
    'us': 'united states of america',
    'uk': 'united kingdom',
    'congo - kinshasa': 'dem. rep. congo',
    'democratic republic of the congo': 'dem. rep. congo',
    'south korea': 'korea',
    'russia': 'russian federation',
    'vietnam': 'viet nam',
};

function normalizeCountryName(name = '') {
    const lower = String(name).trim().toLowerCase();
    return COUNTRY_ALIASES[lower] || lower;
}

const WorldMapChart = ({ data = [], metricLabel = 'Visitors' }) => {
    const [hovered, setHovered] = useState(null);

    const { geographies, pathGenerator } = useMemo(() => {
        const fc = feature(worldData, worldData.objects.countries);
        const filtered = fc.features.filter((f) => f.properties?.name !== 'Antarctica');
        const projection = geoNaturalEarth1().fitSize([640, 320], {
            type: 'FeatureCollection',
            features: filtered,
        });
        return {
            geographies: filtered,
            pathGenerator: geoPath().projection(projection),
        };
    }, []);

    const { lookup, maxCount } = useMemo(() => {
        const map = new Map();
        let max = 0;
        for (const item of data) {
            const rawName = item.country || item._id || '';
            const count = Number(item.count ?? item.users ?? 0);
            if (!rawName || rawName === 'Localhost' || rawName === 'Unknown') continue;
            const norm = normalizeCountryName(rawName);
            map.set(norm, (map.get(norm) || 0) + count);
            if (map.get(norm) > max) max = map.get(norm);
        }
        return { lookup: map, maxCount: Math.max(1, max) };
    }, [data]);

    const rankedList = useMemo(() => {
        return [...data]
            .map((item) => ({
                name: item.country || item._id || 'Unknown',
                count: Number(item.count ?? item.users ?? 0),
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);
    }, [data]);

    const listMax = Math.max(1, ...(rankedList.map((r) => r.count)));

    return (
        <div className="bg-secondary border border-glass-border rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                    <h3 className="text-sm font-mono uppercase tracking-wider text-white">
                        {metricLabel} by Country
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                        Hover any highlighted country for exact count
                    </p>
                </div>
                {hovered && (
                    <div className="px-3 py-1 rounded-full bg-accent/15 border border-accent/40 text-xs font-mono text-accent tabular-nums">
                        {hovered.name}: <strong>{hovered.count}</strong>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* SVG World Map */}
                <div className="lg:col-span-7 bg-primary/60 border border-glass-border rounded-xl p-3 relative overflow-hidden">
                    <svg viewBox="0 0 640 320" className="w-full h-auto block select-none">
                        {geographies.map((geo, idx) => {
                            const geoName = geo.properties?.name || `Country ${idx}`;
                            const count = lookup.get(normalizeCountryName(geoName)) || 0;
                            const intensity = count > 0 ? 0.35 + 0.65 * (count / maxCount) : 0;
                            const fill = count > 0 ? `rgba(16, 185, 129, ${intensity.toFixed(2)})` : '#1f2937';

                            return (
                                <path
                                    key={geo.id || idx}
                                    d={pathGenerator(geo) || ''}
                                    fill={fill}
                                    stroke="#0f172a"
                                    strokeWidth={0.6}
                                    className="transition-colors duration-150 hover:stroke-white cursor-pointer"
                                    onMouseEnter={() => setHovered({ name: geoName, count })}
                                    onMouseLeave={() => setHovered(null)}
                                />
                            );
                        })}
                    </svg>
                </div>

                {/* Ranked Country Table */}
                <div className="lg:col-span-5 space-y-3">
                    <div className="flex justify-between text-[11px] font-mono uppercase text-gray-400 border-b border-glass-border pb-2">
                        <span>Country</span>
                        <span>{metricLabel}</span>
                    </div>
                    {rankedList.length === 0 ? (
                        <p className="text-xs text-gray-500 py-8 text-center font-mono">
                            No country data recorded yet.
                        </p>
                    ) : (
                        rankedList.map((item) => (
                            <div key={item.name} className="space-y-1">
                                <div className="flex justify-between text-xs font-mono">
                                    <span className="text-gray-200 truncate">{item.name}</span>
                                    <span className="text-emerald-400 font-bold tabular-nums">{item.count}</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-accent rounded-full transition-all duration-500"
                                        style={{ width: `${Math.round((item.count / listMax) * 100)}%` }}
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default WorldMapChart;
