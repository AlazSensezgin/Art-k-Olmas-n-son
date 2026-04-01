
import React from 'react';
import { WasteCard } from './WasteCard';
import type { WasteItem, WasteDetails } from '../types';

interface ResultsGridProps {
    items: WasteItem[];
    favorites: string[];
    ratings: {[key: string]: number};
    onToggleFavorite: (itemName: string) => void;
    onRate: (itemName: string, rating: number) => void;
    onGetDetails: (itemName: string) => Promise<{ details: WasteDetails, sources: {title: string, uri: string}[] }>;
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ items, favorites, ratings, onToggleFavorite, onRate, onGetDetails }) => {
    if (items.length === 0) {
        return (
            <div className="col-span-full text-center p-8 bg-white/80 backdrop-blur-sm rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-700">Sonuç bulunamadı.</h3>
                <p className="text-gray-500 mt-2">Lütfen farklı bir anahtar kelime deneyin veya filtreleri temizleyin.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
                <WasteCard 
                    key={item.name} 
                    item={item} 
                    isFavorite={favorites.includes(item.name)}
                    currentRating={ratings[item.name] || 0}
                    onToggleFavorite={() => onToggleFavorite(item.name)}
                    onRate={(rating) => onRate(item.name, rating)}
                    onGetDetails={onGetDetails}
                />
            ))}
        </div>
    );
};
