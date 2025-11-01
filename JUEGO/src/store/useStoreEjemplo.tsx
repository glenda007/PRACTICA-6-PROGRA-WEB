import { create } from 'zustand';

export interface RankingItem {
    name: string;
    score: number;
    date: string;
}

interface EjemploState {
    List: RankingItem[];
    saveList: (name: string, score: number) => void;
    getTopScores: () => RankingItem[];
}

export const useEjemplo = create<EjemploState>((set, get) => ({
    List: [],
    saveList: (name: string, score: number) => {
        const newItem: RankingItem = {
            name,
            score,
            date: new Date().toISOString()
        };
    
        set((state) => ({
            List: [...state.List, newItem].sort((a, b) => a.score - b.score)
        }));
    },
    getTopScores: () => {
        return get().List.slice(0, 10);
    }
}));