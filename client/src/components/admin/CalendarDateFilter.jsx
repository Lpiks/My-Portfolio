import { useState, useEffect, useRef } from 'react';
import { FaCalendarAlt, FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function getLocalTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function formatDisplayDate(dateStr) {
    if (!dateStr) return 'All Days';
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const label = dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    return dateStr === getLocalTodayStr() ? `${label} (Today)` : label;
}

const CalendarDateFilter = ({ selectedDate, onChange }) => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);

    const initial = selectedDate ? selectedDate.split('-').map(Number) : getLocalTodayStr().split('-').map(Number);
    const [viewYear, setViewYear] = useState(initial[0]);
    const [viewMonth, setViewMonth] = useState(initial[1] - 1);

    useEffect(() => {
        const handleOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', handleOutside);
        window.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('mousedown', handleOutside);
            window.removeEventListener('keydown', handleKey);
        };
    }, []);

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const firstDayRaw = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun..6=Sat
    const startOffset = (firstDayRaw + 6) % 7; // Monday=0..Sunday=6

    const todayStr = getLocalTodayStr();

    const prevMonth = () => {
        if (viewMonth === 0) {
            setViewMonth(11);
            setViewYear((y) => y - 1);
        } else {
            setViewMonth((m) => m - 1);
        }
    };

    const nextMonth = () => {
        if (viewMonth === 11) {
            setViewMonth(0);
            setViewYear((y) => y + 1);
        } else {
            setViewMonth((m) => m + 1);
        }
    };

    const selectDay = (dayNum) => {
        const str = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
        onChange(str);
        setOpen(false);
    };

    return (
        <div ref={containerRef} className="relative flex items-center gap-2">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-secondary border border-glass-border hover:border-accent text-sm font-mono text-gray-200 transition-colors"
            >
                <FaCalendarAlt className="text-accent text-xs" />
                <span className="tabular-nums">{formatDisplayDate(selectedDate)}</span>
            </button>

            {selectedDate ? (
                <button
                    type="button"
                    onClick={() => onChange('')}
                    title="Clear date filter (show all days)"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-glass-border hover:border-accent hover:text-accent text-xs font-mono text-gray-300 transition-colors"
                >
                    <FaTimes size={10} /> All Days
                </button>
            ) : (
                <button
                    type="button"
                    onClick={() => onChange(todayStr)}
                    className="px-3 py-2 rounded-lg bg-accent/15 border border-accent/30 hover:bg-accent hover:text-primary text-xs font-mono text-accent font-bold transition-colors"
                >
                    Today
                </button>
            )}

            {open && (
                <div className="absolute right-0 top-12 z-50 w-72 bg-secondary/95 backdrop-blur-xl border border-glass-border rounded-2xl p-4 shadow-2xl">
                    {/* Month Header */}
                    <div className="flex items-center justify-between mb-3">
                        <button
                            type="button"
                            onClick={prevMonth}
                            aria-label="Previous month"
                            className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                        >
                            <FaChevronLeft size={12} />
                        </button>
                        <span className="text-sm font-bold font-heading text-white">
                            {MONTHS[viewMonth]} {viewYear}
                        </span>
                        <button
                            type="button"
                            onClick={nextMonth}
                            aria-label="Next month"
                            className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                        >
                            <FaChevronRight size={12} />
                        </button>
                    </div>

                    {/* Weekday Labels */}
                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono text-gray-500 mb-1.5">
                        {WEEKDAYS.map((w) => (
                            <span key={w}>{w}</span>
                        ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono">
                        {Array.from({ length: startOffset }).map((_, i) => (
                            <span key={`empty-${i}`} />
                        ))}
                        {Array.from({ length: daysInMonth }).map((_, idx) => {
                            const dayNum = idx + 1;
                            const dayStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                            const isSelected = selectedDate === dayStr;
                            const isToday = todayStr === dayStr;

                            return (
                                <button
                                    key={dayNum}
                                    type="button"
                                    onClick={() => selectDay(dayNum)}
                                    className={`py-1.5 rounded-lg tabular-nums transition-colors ${
                                        isSelected
                                            ? 'bg-accent text-primary font-bold'
                                            : isToday
                                                ? 'border border-accent/60 text-accent hover:bg-accent/20'
                                                : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    {dayNum}
                                </button>
                            );
                        })}
                    </div>

                    {/* Footer Quick Actions */}
                    <div className="mt-3 pt-3 border-t border-glass-border flex items-center justify-between text-xs font-mono">
                        <button
                            type="button"
                            onClick={() => {
                                const [ty, tm] = todayStr.split('-').map(Number);
                                setViewYear(ty);
                                setViewMonth(tm - 1);
                                onChange(todayStr);
                                setOpen(false);
                            }}
                            className="text-accent hover:underline font-bold"
                        >
                            Today
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onChange('');
                                setOpen(false);
                            }}
                            className="text-gray-300 hover:text-white hover:underline"
                        >
                            Clear (All Days)
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CalendarDateFilter;
