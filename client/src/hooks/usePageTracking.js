import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../utils/api';
import { initGA, logPageView } from '../utils/analytics';

function getSessionId() {
    let sid = sessionStorage.getItem('portfolio_sid');
    if (!sid) {
        sid = typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        sessionStorage.setItem('portfolio_sid', sid);
    }
    return sid;
}

const usePageTracking = () => {
    const location = useLocation();
    const visitIdRef = useRef(null);
    const enteredAtRef = useRef(Date.now());

    useEffect(() => {
        initGA();
    }, []);

    useEffect(() => {
        logPageView();

        const adminRoute = import.meta.env.VITE_ADMIN_ROUTE || '/spirospero';
        const isAdmin = location.pathname.startsWith(adminRoute);
        const isDisabled = localStorage.getItem('isAdminTrackingDisabled') === 'true';

        if (isAdmin || isDisabled) return;

        enteredAtRef.current = Date.now();
        visitIdRef.current = null;
        let cancelled = false;

        const timer = setTimeout(async () => {
            if (cancelled) return;
            try {
                const res = await api.post('/api/analytics/track', {
                    sessionId: getSessionId(),
                    path: location.pathname,
                    pageTitle: document.title,
                    referrer: document.referrer || '',
                    screen: `${window.screen.width}x${window.screen.height}`,
                    language: navigator.language || '',
                });
                if (!cancelled && res.data?.visitId) {
                    visitIdRef.current = res.data.visitId;
                }
            } catch {
                // Silent non-blocking telemetry
            }
        }, 180);

        const flushDuration = () => {
            if (!visitIdRef.current) return;
            const durationSeconds = Math.round((Date.now() - enteredAtRef.current) / 1000);
            if (durationSeconds <= 0) return;

            const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const payload = JSON.stringify({
                visitId: visitIdRef.current,
                durationSeconds,
            });
            try {
                fetch(`${baseUrl}/api/analytics/duration`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: payload,
                    keepalive: true,
                });
            } catch {
                // Ignore
            }
            visitIdRef.current = null;
        };

        const handleVisibility = () => {
            if (document.visibilityState === 'hidden') {
                flushDuration();
            }
        };

        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            cancelled = true;
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', handleVisibility);
            flushDuration();
        };
    }, [location.pathname]);
};

export default usePageTracking;
