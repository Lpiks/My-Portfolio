import { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';
import { FaPlus, FaMinus, FaRedo } from 'react-icons/fa';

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
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

    const { geographies, pathGenerator, graticulePath } = useMemo(() => {
        const fc = feature(worldData, worldData.objects.countries);
        const filtered = fc.features.filter((f) => f.properties?.name !== 'Antarctica');
        const projection = geoNaturalEarth1().fitSize([720, 360], {
            type: 'FeatureCollection',
            features: filtered,
        });
        const pathGen = geoPath().projection(projection);
        return {
            geographies: filtered,
            pathGenerator: pathGen,
            graticulePath: pathGen(geoGraticule10()) || '',
        };
    }, []);

    const { lookup, maxCount, totalCount } = useMemo(() => {
        const map = new Map();
        let max = 0;
        let total = 0;
        for (const item of data) {
            const rawName = item.country || item._id || '';
            const count = Number(item.count ?? item.users ?? 0);
            if (!rawName || rawName === 'Localhost' || rawName === 'Unknown') continue;
            const norm = normalizeCountryName(rawName);
            const next = (map.get(norm) || 0) + count;
            map.set(norm, next);
            if (next > max) max = next;
            total += count;
        }
        return { lookup: map, maxCount: Math.max(1, max), totalCount: Math.max(1, total) };
    }, [data]);

    const activeCentroids = useMemo(() => {
        const pins = [];
        for (const geo of geographies) {
            const name = geo.properties?.name || '';
            const count = lookup.get(normalizeCountryName(name)) || 0;
            if (count > 0) {
                const centroid = pathGenerator.centroid(geo);
                if (centroid && !Number.isNaN(centroid[0]) && !Number.isNaN(centroid[1])) {
                    pins.push({ name, count, x: centroid[0], y: centroid[1] });
                }
            }
        }
        return pins;
    }, [geographies, lookup, pathGenerator]);

    const rankedList = useMemo(() => {
        return [...data]
            .map((item) => ({
                name: item.country || item._id || 'Unknown',
                count: Number(item.count ?? item.users ?? 0),
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);
    }, [data]);

    const listMax = Math.max(1, ...rankedList.map((r) => r.count));

    const handleMouseDown = (e) => {
        if (zoom <= 1) return;
        setIsDragging(true);
        setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        if (isDragging) {
            setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
        }
    };

    const handleMouseUp = () => setIsDragging(false);

    const handleWheel = (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.35 : 1 / 1.35;
        setZoom((z) => {
            const next = Math.max(1, Math.min(8, +(z * factor).toFixed(2)));
            if (next === 1) setPan({ x: 0, y: 0 });
            return next;
        });
    };

    const handleReset = () => {
        setZoom(1);
        setPan({ x: 0, y: 0 });
    };

    return (
        <div className="bg-secondary border border-glass-border rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                    <h3 className="text-sm font-mono uppercase tracking-wider text-white">
                        {metricLabel} by Country
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                        Interactive global distribution · Zoom, pan, or hover any territory
                    </p>
                </div>
                <span className="text-[11px] font-mono text-gray-400 tabular-nums">
                    {activeCentroids.length} active {activeCentroids.length === 1 ? 'country' : 'countries'}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Interactive Pro SVG World Map */}
                <div
                    className={`lg:col-span-8 bg-[#050814] border border-glass-border rounded-xl relative overflow-hidden select-none ${
                        zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
                    }`}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onWheel={handleWheel}
                    onMouseLeave={() => {
                        setIsDragging(false);
                        setHovered(null);
                    }}
                >
                    <svg viewBox="0 0 720 360" className="w-full h-auto block">
                        <g
                            style={{
                                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                                transformOrigin: 'center center',
                                transition: isDragging ? 'none' : 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                        >
                            {/* Longitude / Latitude Graticule */}
                            <path d={graticulePath} fill="none" stroke="rgba(148, 163, 184, 0.08)" strokeWidth={0.5} />

                            {/* Country Polygons */}
                            {geographies.map((geo, idx) => {
                                const geoName = geo.properties?.name || `Country ${idx}`;
                                const count = lookup.get(normalizeCountryName(geoName)) || 0;
                                const intensity = count > 0 ? 0.35 + 0.65 * (count / maxCount) : 0;
                                const fill = count > 0 ? `rgba(16, 185, 129, ${intensity.toFixed(2)})` : '#161e2e';

                                return (
                                    <path
                                        key={geo.id || idx}
                                        d={pathGenerator(geo) || ''}
                                        fill={fill}
                                        stroke="#0b1120"
                                        strokeWidth={0.55 / zoom}
                                        className="transition-colors duration-150 hover:fill-emerald-400/70 hover:stroke-white/60 cursor-pointer"
                                        onMouseEnter={() => setHovered({ name: geoName, count })}
                                    />
                                );
                            })}

                            {/* Glowing Pulse Markers on Active Countries */}
                            {activeCentroids.map((pin) => (
                                <g key={pin.name} className="pointer-events-none">
                                    <circle
                                        cx={pin.x}
                                        cy={pin.y}
                                        r={7 / zoom}
                                        fill="rgba(16, 185, 129, 0.25)"
                                        className="animate-ping"
                                    />
                                    <circle
                                        cx={pin.x}
                                        cy={pin.y}
                                        r={3.2 / zoom}
                                        fill="#34d399"
                                        stroke="#050814"
                                        strokeWidth={1 / zoom}
                                    />
                                </g>
                            ))}
                        </g>
                    </svg>

                    {/* Zoom Controls */}
                    <div className="absolute bottom-3 right-3 flex flex-col items-center gap-1 bg-secondary/90 backdrop-blur-md border border-glass-border rounded-lg p-1 shadow-xl">
                        <span className="text-[10px] font-mono text-accent px-1.5 py-0.5 tabular-nums">
                            {zoom.toFixed(1)}x
                        </span>
                        <button
                            type="button"
                            onClick={() => setZoom((z) => Math.min(8, +(z * 1.5).toFixed(2)))}
                            aria-label="Zoom in"
                            className="p-2 text-gray-300 hover:text-accent transition-colors rounded border-t border-glass-border"
                        >
                            <FaPlus size={11} />
                        </button>
                        <button
                            type="button"
                            onClick={() =>
                                setZoom((z) => {
                                    const next = Math.max(1, +(z / 1.5).toFixed(2));
                                    if (next === 1) setPan({ x: 0, y: 0 });
                                    return next;
                                })
                            }
                            aria-label="Zoom out"
                            className="p-2 text-gray-300 hover:text-accent transition-colors rounded border-t border-glass-border"
                        >
                            <FaMinus size={11} />
                        </button>
                        {zoom > 1 && (
                            <button
                                type="button"
                                onClick={handleReset}
                                aria-label="Reset map"
                                className="p-2 text-gray-300 hover:text-accent transition-colors rounded border-t border-glass-border"
                            >
                                <FaRedo size={10} />
                            </button>
                        )}
                    </div>

                    {/* Heat Scale Legend */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-secondary/85 backdrop-blur-md border border-glass-border rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-gray-400">
                        <span>0</span>
                        <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[#161e2e] via-emerald-700 to-emerald-400" />
                        <span className="text-emerald-400 tabular-nums">{maxCount}</span>
                    </div>

                    {/* Floating Glassmorphic Tooltip */}
                    {hovered && (
                        <div
                            className="pointer-events-none absolute z-20 px-3 py-1.5 rounded-lg bg-black/85 backdrop-blur-md border border-accent/40 text-xs font-mono text-white shadow-2xl whitespace-nowrap"
                            style={{
                                left: Math.min(tooltipPos.x + 12, 480),
                                top: Math.max(tooltipPos.y - 38, 8),
                            }}
                        >
                            <span className="font-bold">{hovered.name}</span>:{' '}
                            <span className="text-accent font-bold tabular-nums">{hovered.count}</span>{' '}
                            {hovered.count > 0 && (
                                <span className="text-gray-400 tabular-nums">
                                    ({Math.round((hovered.count / totalCount) * 100)}%)
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Ranked Country Table */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-3">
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
        </div>
    );
};

export default WorldMapChart;
