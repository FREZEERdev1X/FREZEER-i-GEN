
import React, { memo } from 'react';

const Snowfall: React.FC = () => {
    const snowflakes = Array.from({ length: 100 }).map((_, i) => {
        const style = {
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}vw`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            animationDelay: `${Math.random() * 5}s`,
            animationName: Math.random() > 0.5 ? 'fall' : 'fall-reverse',
        };
        return <div key={i} className="snowflake" style={style}></div>;
    });

    return <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">{snowflakes}</div>;
};

export default memo(Snowfall);
