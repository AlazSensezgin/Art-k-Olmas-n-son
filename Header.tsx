
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                Atığını Değerlendir 🌱
            </h1>
            <p className="text-lg text-gray-600">
                Evsel atıklar için yaratıcı ve sürdürülebilir yeniden kullanım fikirleri.
            </p>
        </header>
    );
};
