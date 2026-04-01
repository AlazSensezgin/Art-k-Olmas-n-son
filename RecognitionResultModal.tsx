import React from 'react';
import type { AnalysisResult } from '../types';

interface RecognitionResultModalProps {
    isOpen: boolean;
    onClose: () => void;
    isLoading: boolean;
    error: string | null;
    result: AnalysisResult | null;
}

export const RecognitionResultModal: React.FC<RecognitionResultModalProps> = ({ isOpen, onClose, isLoading, error, result }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Kapat"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="text-center mb-6">
                    <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-green-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">Görsel Analiz</h3>
                </div>

                {isLoading && (
                    <div className="flex flex-col items-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-100 border-t-green-600 mb-4"></div>
                        <p className="text-gray-600 font-medium">Atık türü belirleniyor...</p>
                        <p className="text-gray-400 text-sm mt-2">Yapay zeka fotoğrafınızı inceliyor</p>
                    </div>
                )}

                {!isLoading && error && (
                    <div className="text-center py-4 bg-red-50 rounded-xl p-4 border border-red-100">
                        <p className="text-red-600 font-medium mb-2">Bir hata oluştu</p>
                        <p className="text-red-500 text-sm mb-4">{error}</p>
                        <button onClick={onClose} className="bg-white text-red-600 border border-red-200 px-6 py-2 rounded-full hover:bg-red-50 transition font-medium">Kapat</button>
                    </div>
                )}

                {!isLoading && result && (
                    <div className="text-left space-y-4">
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Tespit Edilen Nesne</span>
                            <div className="text-lg font-bold text-green-800 bg-green-100/50 px-4 py-3 rounded-xl border border-green-100">
                                {result.name}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Yaratıcı Fikirler</span>
                            <div className="bg-gray-50 rounded-xl p-2 border border-gray-100 max-h-60 overflow-y-auto">
                                <ul className="space-y-2">
                                    {result.ideas.map((idea, idx) => (
                                        <li key={idx} className="flex items-start text-gray-700 bg-white p-3 rounded-lg shadow-sm border border-gray-100/50">
                                            <span className="text-green-500 mr-2 mt-0.5 text-lg leading-none">•</span>
                                            <span className="text-sm leading-relaxed">{idea}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};