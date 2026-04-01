
export interface WasteItem {
    name: string;
    category: string;
    ideas: string[];
}

export interface AnalysisResult {
    name: string;
    ideas: string[];
}

export interface WasteDetails {
    environmentalImpact: string;
    decompositionTime: string;
    recyclingDifficulty: string;
}
