
import React, { useState } from 'react';
import type { WasteItem, WasteDetails } from '../types';
import { Rating } from './Rating';

interface WasteCardProps {
    item: WasteItem;
    isFavorite: boolean;
    currentRating: number;
    onToggleFavorite: () => void;
    onRate: (rating: number) => void;
    onGetDetails: (itemName: string) => Promise<{ details: WasteDetails, sources: {title: string, uri: string}[] }>;
}

export const WasteCard: React.FC<WasteCardProps> = ({ item, isFavorite, currentRating, onToggleFavorite, onRate, onGetDetails }) => {
    const [details, setDetails] = useState<WasteDetails | null>(null);
    const [sources, setSources] = useState<{title: string, uri: string}[]>([]);
    const [isLoadingDetails, setIsLoadingDetails] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFetchDetails = async () => {
        if (showDetails && details) {
            setShowDetails(false);
            return;
        }
        if (details) {
            setShowDetails(true);
            return;
        }

        setIsLoadingDetails(true);
        setError(null);
        try {
            const result = await onGetDetails(item.name);
            setDetails(result.details);
            setSources(result.sources);
            setShowDetails(true);
        } catch (err) {
            setError("Bilgiler yüklenemedi.");
        } finally {
            setIsLoadingDetails(false);
        }
    };

    return (
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md flex flex-col transition-all duration-300 ease-in-out hover:transform hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl border border-transparent hover:border-green-200 relative group h-full justify-between card-enter">
            <div>
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-green-800 pr-8">{item.name}</h3>
                    <div className="flex flex-col items-end gap-2">
                        <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded-md whitespace-nowrap">
                            {item.category}
                        </span>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite();
                            }}
                            className={`transition-all duration-300 p-2.5 rounded-full focus:outline-none transform active:scale-90
                                ${isFavorite 
                                    ? 'text-red-500 bg-red-50 hover:bg-red-100 hover:scale-110 shadow-sm' 
                                    : 'text-gray-300 hover:text-red-400 hover:bg-gray-50 hover:scale-110'
                                }`}
                            aria-label={isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
                        >
                            {isFavorite ? (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 drop-shadow-sm transition-transform duration-300">
                                    <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 transition-transform duration-300">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
                <ul className="space-y-3 mb-6">
                    {item.ideas.map((idea, index) => (
                        <li key={index} className="flex items-start text-gray-700">
                             <svg className="w-4 h-4 text-green-500 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span className="text-sm">{idea}</span>
                        </li>
                    ))}
                </ul>

                {/* Detaylar Butonu */}
                <button
                    onClick={handleFetchDetails}
                    disabled={isLoadingDetails}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all mb-4 duration-200
                        ${showDetails 
                            ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                            : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 shadow-sm hover:shadow'
                        }`}
                >
                    {isLoadingDetails ? (
                         <svg className="animate-spin h-4 w-4 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                        </svg>
                    )}
                    {showDetails ? 'Detayları Gizle' : 'Çevresel Analiz'}
                </button>
                
                {error && <p className="text-xs text-red-500 text-center mb-2">{error}</p>}

                {/* Detaylar Bölümü */}
                {showDetails && details && (
                    <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 text-sm space-y-3 mb-4 animate-fadeIn">
                        <div>
                            <h4 className="font-bold text-blue-800 text-xs uppercase tracking-wider mb-1">Çevresel Etki</h4>
                            <p className="text-gray-700 leading-relaxed">{details.environmentalImpact}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                             <div>
                                <h4 className="font-bold text-blue-800 text-xs uppercase tracking-wider mb-1">Yok Olma</h4>
                                <p className="text-gray-700 font-medium bg-white px-2 py-1 rounded border border-blue-100 inline-block">{details.decompositionTime}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-blue-800 text-xs uppercase tracking-wider mb-1">Geri Dönüşüm</h4>
                                <p className="text-gray-700 font-medium bg-white px-2 py-1 rounded border border-blue-100 inline-block">{details.recyclingDifficulty}</p>
                            </div>
                        </div>
                        {sources.length > 0 && (
                            <div className="pt-2 border-t border-blue-100 mt-2">
                                <span className="text-xs text-gray-500 block mb-1">Kaynaklar:</span>
                                <div className="flex flex-wrap gap-2">
                                    {sources.slice(0, 2).map((source, i) => (
                                        <a 
                                            key={i} 
                                            href={source.uri} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-xs text-blue-600 hover:underline truncate max-w-[120px]"
                                        >
                                            {source.title}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            <div className="space-y-2">
                <Rating currentRating={currentRating} onRate={onRate} />
            </div>
        </div>
    );
};
