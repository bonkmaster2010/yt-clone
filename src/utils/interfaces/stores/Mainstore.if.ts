

export interface MainStoreIf{
    /* Checks mobile state */
    isMobile: boolean;
    setIsMobile: (boo: boolean) => void;

    /* Sidebar */
    showSidebar: boolean;
    setShowSidebar: (boolean: boolean) => void;

    /* Track videos */
    usedVideoIds: Set<string>;
    addVideos: (ids: string[]) => void;
    getUnusedVideos: (allVideos: any[]) => any[];
}