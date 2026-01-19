
import React from 'react';

const Icon = ({ name, size = 24, filled = false, className = '' }) => {
    return (
        <span
            className={`material-symbols-outlined ${filled ? 'filled' : ''} ${className}`}
            style={{
                fontSize: `${size}px`,
                fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0"
            }}
        >
            {name}
        </span>
    );
};

export default Icon;
