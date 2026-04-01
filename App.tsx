
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { ResultsGrid } from './components/ResultsGrid';
import { Footer } from './components/Footer';
import { RecognitionResultModal } from './components/RecognitionResultModal';
import { CameraCaptureModal } from './components/CameraCaptureModal';
import { wasteData } from './constants/wasteData';
import type { WasteItem, AnalysisResult, WasteDetails } from './types';
import { GoogleGenAI } from "@google/genai";

// TypeScript'in process.env hatası vermemesi için global tanım
declare const process: {
  env: {
    API_KEY: string;
  }
};

const App: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
    const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
    const searchContainerRef = useRef<HTMLDivElement>(null);

    // Favorites State
    const [favorites, setFavorites] = useState<string[]>(() => {
        const saved = localStorage.getItem('waste_favorites');
        return saved ? JSON.parse(saved) : [];
    });
    const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false);

    // Ratings State
    const [ratings, setRatings] = useState<{[key: string]: number}>(() => {
        const saved = localStorage.getItem('waste_ratings');
        return saved ? JSON.parse(saved) : {};
    });

    // Image Recognition States
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [analysisError, setAnalysisError] = useState<string | null>(null);
    const [showAnalysisModal, setShowAnalysisModal] = useState<boolean>(false);
    
    // Camera Modal State
    const [showCameraModal, setShowCameraModal] = useState<boolean>(false);

    // Persist favorites
    useEffect(() => {
        localStorage.setItem('waste_favorites', JSON.stringify(favorites));
    }, [favorites]);

    // Persist ratings
    useEffect(() => {
        localStorage.setItem('waste_ratings', JSON.stringify(ratings));
    }, [ratings]);

    const handleToggleFavorite = (itemName: string) => {
        setFavorites(prev => 
            prev.includes(itemName) 
                ? prev.filter(name => name !== itemName) 
                : [...prev, itemName]
        );
    };

    const handleRate = (itemName: string, rating: number) => {
        setRatings(prev => ({
            ...prev,
            [itemName]: rating
        }));
    };

    // Kategorileri benzersiz bir liste olarak al
    const categories = useMemo(() => {
        const allCategories = wasteData.map(item => item.category);
        return ['Tümü', ...Array.from(new Set(allCategories))];
    }, []);

    const filteredData = useMemo((): WasteItem[] => {
        let data = [...wasteData]; // Orijinal diziyi bozmamak için kopyala

        // 1. ADIM: PUANA GÖRE SIRALA (Yüksek puan en üstte)
        data.sort((a, b) => {
            const ratingA = ratings[a.name] || 0;
            const ratingB = ratings[b.name] || 0;
            // Puanlar eşitse isme göre sırala (opsiyonel, düzenli görünüm için)
            if (ratingB === ratingA) {
                return a.name.localeCompare(b.name);
            }
            return ratingB - ratingA;
        });

        // 2. ADIM: FAVORİLERİ FİLTRELE
        if (showOnlyFavorites) {
            data = data.filter(item => favorites.includes(item.name));
        }

        // 3. ADIM: KATEGORİYE GÖRE FİLTRELE
        if (selectedCategory !== 'Tümü') {
            data = data.filter(item => item.category === selectedCategory);
        }

        // 4. ADIM: ARAMA TERİMİNE GÖRE FİLTRELE
        if (searchTerm) {
            data = data.filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
            );
        }

        return data;
    }, [searchTerm, selectedCategory, showOnlyFavorites, favorites, ratings]); // ratings değişince yeniden hesapla

    const suggestions = useMemo((): string[] => {
        if (!searchTerm) {
            return [];
        }
        // Sadece filtrelenmiş veri üzerinden öneri yap
        const sourceData = selectedCategory === 'Tümü' 
            ? wasteData 
            : wasteData.filter(item => item.category === selectedCategory);
            
        const matches = sourceData.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
        );

        if (matches.length === 1 && matches[0].name.toLowerCase() === searchTerm.toLowerCase().trim()) {
            return [];
        }
        return matches.map(item => item.name);
    }, [searchTerm, selectedCategory]);
    
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
        setShowSuggestions(true);
    };
    
    const handleSuggestionClick = (suggestion: string) => {
        setSearchTerm(suggestion);
        setShowSuggestions(false);
    };

    const handleCategorySelect = (category: string) => {
        setSelectedCategory(category);
        setSearchTerm('');
    };

    const handleFocus = () => {
        if (searchTerm) {
            setShowSuggestions(true);
        }
    }

    // Fetch detailed environmental info using Search Grounding
    const handleGetWasteDetails = async (itemName: string): Promise<{ details: WasteDetails, sources: {title: string, uri: string}[] }> => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = `Araştır: ${itemName}. Bu atık türü hakkında şu 3 bilgiyi ver:
            1. Çevresel Etkisi (Kısaca)
            2. Doğada Tahmini Yok Olma Süresi
            3. Geri Dönüşüm Zorluk Derecesi (Kolay/Orta/Zor ve nedeni)

            Yanıtı SADECE şu JSON formatında ver (Markdown bloğu kullanma):
            {
              "environmentalImpact": "...",
              "decompositionTime": "...",
              "recyclingDifficulty": "..."
            }`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    tools: [{ googleSearch: {} }] // Enable Search Grounding
                }
            });

            // Parse text content
            const text = response.text;
            if (!text) {
                throw new Error("Yanıt boş geldi.");
            }

            let jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const details: WasteDetails = JSON.parse(jsonStr);

            // Extract grounding metadata (sources)
            const sources: {title: string, uri: string}[] = [];
            
            // Güvenli erişim için optional chaining
            const candidates = response.candidates;
            const groundingMetadata = candidates?.[0]?.groundingMetadata;
            const chunks = groundingMetadata?.groundingChunks;
            
            if (chunks) {
                chunks.forEach(chunk => {
                    // Tip güvenliği için 'as any' kullanıyoruz çünkü SDK tipleri bazen eksik olabiliyor
                    const web = (chunk as any).web;
                    if (web) {
                        sources.push({
                            title: web.title || "Kaynak",
                            uri: web.uri || "#"
                        });
                    }
                });
            }

            return { details, sources };

        } catch (error) {
            console.error("Error fetching waste details:", error);
            throw new Error("Detaylar alınamadı.");
        }
    };

    // Common AI Logic for both File Upload and Camera Capture
    const handleGenerateAIResponse = async (base64Data: string, mimeType: string = 'image/jpeg') => {
        setIsAnalyzing(true);
        setAnalysisError(null);
        setAnalysisResult(null);
        setShowAnalysisModal(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = "Bu resimdeki atık nesnesini tanımla. Nesnenin Türkçe adını ve onun için 3 adet yaratıcı geri dönüşüm/yeniden kullanım fikrini Türkçe olarak ver. Yanıtı sadece şu JSON formatında ver: { \"name\": \"Nesne Adı\", \"ideas\": [\"Fikir 1\", \"Fikir 2\", \"Fikir 3\"] }. Markdown kullanma.";

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: {
                    parts: [
                        { inlineData: { mimeType: mimeType, data: base64Data } },
                        { text: prompt }
                    ]
                }
            });

            const text = response.text;
            if (!text) throw new Error("Yapay zeka yanıt vermedi.");
            
            const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            
            try {
                const result = JSON.parse(jsonStr);
                if (result.name && Array.isArray(result.ideas)) {
                    setAnalysisResult(result);
                } else {
                    throw new Error("Geçersiz yanıt formatı.");
                }
            } catch (e) {
                console.error("JSON parse error:", e);
                throw new Error("Yanıt işlenemedi.");
            }

        } catch (error) {
            console.error("AI Analysis failed", error);
            setAnalysisError("Görüntü analiz edilemedi. Lütfen tekrar deneyin veya farklı bir fotoğraf yükleyin.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Handler for File Upload
    const handleImageUpload = async (file: File) => {
        try {
            const base64Data = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                    const result = reader.result as string;
                    const base64 = result.split(',')[1];
                    resolve(base64);
                };
                reader.onerror = error => reject(error);
            });
            
            await handleGenerateAIResponse(base64Data, file.type);
        } catch (error) {
            console.error("File reading failed", error);
            setAnalysisError("Dosya okunamadı.");
            setShowAnalysisModal(true);
        }
    };

    // Handler for Camera Capture
    const handleCameraCapture = async (dataUrl: string) => {
        const base64Data = dataUrl.split(',')[1];
        await handleGenerateAIResponse(base64Data, 'image/jpeg');
    };

    const closeAnalysisModal = () => {
        setShowAnalysisModal(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="container mx-auto p-4 md:p-8">
            <Header />
            
            <div ref={searchContainerRef} className="max-w-2xl mx-auto mb-6 sticky top-4 z-10">
                <div className="relative z-20">
                    <SearchBar
                        value={searchTerm}
                        onChange={handleSearchChange}
                        onFocus={handleFocus}
                        suggestions={suggestions}
                        onSuggestionClick={handleSuggestionClick}
                        showSuggestions={showSuggestions && searchTerm.length > 0}
                        onImageUpload={handleImageUpload}
                        onOpenCamera={() => setShowCameraModal(true)}
                        isAnalyzing={isAnalyzing}
                    />
                </div>
                
                {/* Kontrol Paneli: Favoriler Butonu */}
                <div className="flex justify-end mt-3 px-2">
                    <button
                        onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm ${
                            showOnlyFavorites 
                                ? 'bg-red-500 text-white hover:bg-red-600' 
                                : 'bg-white/90 text-gray-600 hover:text-red-500 hover:bg-white'
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={showOnlyFavorites ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        Favorilerim ({favorites.length})
                    </button>
                </div>
            </div>

            <CategoryFilter 
                categories={categories} 
                selectedCategory={selectedCategory} 
                onSelectCategory={handleCategorySelect} 
            />

            <main id="resultsContainer">
                {showOnlyFavorites && filteredData.length === 0 && favorites.length === 0 ? (
                     <div className="col-span-full text-center p-8 bg-white/80 backdrop-blur-sm rounded-lg shadow-md">
                        <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-red-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-700">Henüz favoriniz yok.</h3>
                        <p className="text-gray-500 mt-2">Beğendiğiniz fikirleri kaydetmek için kalp ikonuna tıklayın.</p>
                    </div>
                ) : (
                    <ResultsGrid 
                        items={filteredData} 
                        favorites={favorites}
                        ratings={ratings}
                        onToggleFavorite={handleToggleFavorite}
                        onRate={handleRate}
                        onGetDetails={handleGetWasteDetails}
                    />
                )}
            </main>
            
            <RecognitionResultModal 
                isOpen={showAnalysisModal}
                onClose={closeAnalysisModal}
                isLoading={isAnalyzing}
                error={analysisError}
                result={analysisResult}
            />

            <CameraCaptureModal 
                isOpen={showCameraModal}
                onClose={() => setShowCameraModal(false)}
                onCapture={handleCameraCapture}
            />
            
            <Footer />
        </div>
    );
};

export default App;
