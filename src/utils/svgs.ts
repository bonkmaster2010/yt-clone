interface SidebarSvgProps{
    text: string;
    svgType: string;
    svgTypeActive?: string;
    route: string;
    playlist?: string;
}

export const sidebarMainSvgs: SidebarSvgProps[] = [
    {text: "Home", svgType: "home", svgTypeActive: "home-active", route: '/'},
    {text: "Shorts", svgType: "shorts", svgTypeActive: "shorts-active", route: '/shorts'},
    {text: "Subscriptions", svgType: "subscription", svgTypeActive: "subscription-active", route: '/subscriptions'},
];

export const sidebarUserContentSvgs: SidebarSvgProps[] = [
    {text: "History", svgType: "history", route: '/you/history'},
    {text: "Playlists", svgType: "playlist", route: '/you/playlists'},
    {text: "Watch later", svgType: "watch-later", svgTypeActive: 'watch-later-active', route: '/you/playlist?list=WL', playlist: 'WL'},
    {text: "Liked videos", svgType: "liked-videos", svgTypeActive: 'liked-videos-active', route: '/you/playlist?list=LL', playlist: 'LL'},
];

export const sidebarOtherSvgs: SidebarSvgProps[] = [
    {text: "Settings", svgType: 'settings', svgTypeActive: 'settings-active', route: '/account'}
];

export const sidebarPartSvgs: SidebarSvgProps[] = [
    {text: "Home", svgType: "home", svgTypeActive: "home-active", route: '/'},
    {text: "Shorts", svgType: "shorts", svgTypeActive: "shorts-active", route: '/shorts'},
    {text: "Subscriptions", svgType: "subscription", svgTypeActive: "subscription-active", route: '/subscriptions'},
    {text: "You", svgType: "you", svgTypeActive: "you-active", route: '/you'}
];
