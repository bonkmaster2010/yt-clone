export const sidebarMainSvgs = [
    {text: "Home", svgType: "home", svgTypeActive: "home-active", route: '/'},
    {text: "Shorts", svgType: "shorts", svgTypeActive: "shorts-active", route: '/shorts'},
    {text: "Subscriptions", svgType: "subscription", svgTypeActive: "subscription-active", route: '/subscriptions'},
];

export const sidebarUserContentSvgs = [
    {text: "History", svgType: "history", route: '/you/history'},
    {text: "Playlists", svgType: "playlist", route: '/you/playlists'},
    {text: "Watch later", svgType: "watch-later", svgTypeActive: 'watch-later-active', route: '/you/playlists?list=WL'},
    {text: "Liked Videos", svgType: "liked-videos", svgTypeActive: 'liked-videos-active', route: '/you/playlists?list-LL'},
];

export const sidebarOtherSvgs = [
    {text: "Settings", svgType: 'settings', svgTypeActive: 'settings-active', route: '/account'}
];

export const sidebarPartSvgs = [
    {text: "Home", svgType: "home", svgTypeActive: "home-active", route: '/'},
    {text: "Shorts", svgType: "shorts", svgTypeActive: "shorts-active", route: '/shorts'},
    {text: "Subscriptions", svgType: "subscription", svgTypeActive: "subscription-active", route: '/subscriptions'},
    {text: "You", svgType: "you", svgTypeActive: "you-active", route: '/you'}
];
