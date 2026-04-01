import React, { useRef } from 'react';

interface SearchBarProps {
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onFocus: () => void;
    suggestions: string[];
    onSuggestionClick: (suggestion: string) => void;
    showSuggestions: boolean;
    onImageUpload: (file: File) => void;
    onOpenCamera: () => void;
    isAnalyzing: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
    value, 
    onChange, 
    onFocus, 
    suggestions, 
    onSuggestionClick, 
    showSuggestions,
    onImageUpload,
    onOpenCamera,
    isAnalyzing
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageUpload(file);
        }
        // Reset input value to allow selecting the same file again
        if (event.target) {
            event.target.value = '';
        }
    };

    return (
        <>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-full shadow-lg flex items-center">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </div>
                <input
                    type="text"
                    id="searchInput"
                    placeholder="Atık adı yazın veya fotoğraf yükleyin..."
                    className="w-full py-4 pl-12 pr-28 bg-transparent border-0 rounded-full focus:ring-2 focus:ring-green-500 text-gray-800 placeholder-gray-500 outline-none"
                    value={value}
                    onChange={onChange}
                    onFocus={onFocus}
                    autoComplete="off"
                />
                <div className="absolute inset-y-0 right-0 pr-2 flex items-center gap-1">
                    {/* Canlı Kamera Butonu */}
                     <button
                        onClick={onOpenCamera}
                        disabled={isAnalyzing}
                        className={`p-2 rounded-full transition-colors ${isAnalyzing ? 'bg-gray-100 cursor-not-allowed' : 'hover:bg-gray-100 text-gray-500 hover:text-green-600'}`}
                        title="Kamerayı Aç"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                        </svg>
                    </button>

                    {/* Dosya Yükle Butonu */}
                    <button
                        onClick={handleUploadClick}
                        disabled={isAnalyzing}
                        className={`p-2 rounded-full transition-colors ${isAnalyzing ? 'bg-gray-100 cursor-not-allowed' : 'hover:bg-gray-100 text-gray-500 hover:text-blue-600'}`}
                        title="Galeri/Dosya Yükle"
                    >
                        {isAnalyzing ? (
                             <svg className="animate-spin h-6 w-6 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                            </svg>
                        )}
                    </button>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={handleFileChange}
                    />
                </div>
            </div>
            {showSuggestions && suggestions.length > 0 && (
                <div className="absolute w-full mt-1 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg z-20 hidden md:block overflow-hidden max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                        <div
                            key={index}
                            className="suggestion-item text-gray-700 px-5 py-3 cursor-pointer transition-colors duration-200 hover:bg-green-50"
                            onClick={() => onSuggestionClick(suggestion)}
                        >
                            {suggestion}
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};