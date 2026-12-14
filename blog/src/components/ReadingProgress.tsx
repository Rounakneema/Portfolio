'use client';

import { useEffect, useState } from 'react';

export function ReadingProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const article = document.getElementById('article-body');
            if (!article) return;
            const rect = article.getBoundingClientRect();
            const fraction = (window.innerHeight - rect.top) / rect.height;
            setProgress(Math.max(0, Math.min(fraction, 1)) * 100);
        };

        updateProgress();
        window.addEventListener('resize', updateProgress);
        window.addEventListener('scroll', updateProgress);
        return () => {
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
        };
    }, []);

    return (
        <div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 h-1 bg-blue-600 z-50" style={{ width: `${progress}%` }} />
    );
}
