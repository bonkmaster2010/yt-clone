import { create } from "zustand";
import type { MainStoreIf } from "../utils/interfaces/stores/Mainstore.if";

const useMainStore = create<MainStoreIf>((set, get) => ({
    isMobile: false,
    setIsMobile: (boo) => set({isMobile: boo}),

    showSidebar: false,
    setShowSidebar: (boo) => set({showSidebar: boo}),

    usedVideoIds: new Set(),
    
    addVideos: (ids: string[]) => {
        set(state => {
        const newSet = new Set(state.usedVideoIds);
        ids.forEach(id => newSet.add(id));
        return { usedVideoIds: newSet };
        });
    },

    getUnusedVideos: (allVideos: any[]) => {
        const usedIds = get().usedVideoIds;
        return allVideos.filter(v => !usedIds.has(v.videoId));
    }
}));

export default useMainStore;

