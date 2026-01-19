
import React, { useState, useEffect } from 'react';
import Icon from '../ui/Icon';

const TimerWarning = () => {
    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="mb-6 flex items-center justify-between rounded-lg bg-orange-50 dark:bg-orange-900/20 px-4 py-3 text-orange-700 dark:text-orange-300 border border-orange-100 dark:border-orange-800">
            <div className="flex items-center gap-2">
                <Icon name="timer" size={20} />
                <span className="text-sm font-medium">Selesaikan pembayaran dalam</span>
            </div>
            <span className="font-bold">{formatTime(timeLeft)}</span>
        </div>
    );
};

export default TimerWarning;
