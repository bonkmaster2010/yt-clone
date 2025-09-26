

export interface MainStoreIf{
    /* Checks mobile state */
    isMobile: boolean;
    setIsMobile: (boo: boolean) => void;

    /* Sidebar */
    showSidebar: boolean;
    setShowSidebar: (boolean: boolean) => void;
}