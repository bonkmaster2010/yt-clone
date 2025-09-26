import { create } from "zustand";
import type { MainStoreIf } from "../utils/interfaces/stores/Mainstore.if";

const useMainStore = create<MainStoreIf>((set) => ({
    isMobile: false,
    setIsMobile: (boo) => set({isMobile: boo}),

    showSidebar: false,
    setShowSidebar: (boo) => set({showSidebar: boo})
}));

export default useMainStore;
