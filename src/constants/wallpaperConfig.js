const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`;

const grainy = (gradient) => `${GRAIN}, ${gradient}`;

export const wallpapers = [
    {
        id: 'grainy-blue',
        name: 'Grainy Blue',
        gradient: grainy('linear-gradient(180deg, #215382 0%, #5887b5 60%, #8cb0d1 100%)'),
        accent: '#4f89c4',
    },
    {
        id: 'grainy-green',
        name: 'Grainy Green',
        gradient: grainy('linear-gradient(180deg, #324720 0%, #6d825d 60%, #99ab8b 100%)'),
        accent: '#7f9c58',
    },
    {
        id: 'grainy-purple',
        name: 'Grainy Purple',
        gradient: grainy('linear-gradient(180deg, #352b59 0%, #6d648f 60%, #9890b5 100%)'),
        accent: '#8b7fc1',
    },
    {
        id: 'grainy-black',
        name: 'Grainy Black',
        gradient: grainy('linear-gradient(180deg, #141414 0%, #4d4d4d 58%, #8c8c8c 100%)'),
        accent: '#9a9a9a',
    },
    {
        id: 'grainy-amber',
        name: 'Grainy Amber',
        gradient: grainy('linear-gradient(180deg, #8a4310 0%, #d48b3c 60%, #e6b778 100%)'),
        accent: '#cf8a3a',
    },
    {
        id: 'grainy-blush',
        name: 'Grainy Blush',
        gradient: grainy('linear-gradient(180deg, #873d47 0%, #cc8684 60%, #e0a7a8 100%)'),
        accent: '#c9737b',
    },
];