const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`;

const grainy = (gradient) => `${GRAIN}, ${gradient}`;

export const wallpapers = [
    {
        id: 'grainy-blue',
        name: 'Grainy Blue',
        gradient: grainy('linear-gradient(180deg, #215382 0%, #5887b5 60%, #c4d6e6 100%)'),
        accent: '#4f89c4',
    },
    {
        id: 'grainy-green',
        name: 'Grainy Green',
        gradient: grainy('linear-gradient(180deg, #324720 0%, #6d825d 60%, #c8d1be 100%)'),
        accent: '#7f9c58',
    },
    {
        id: 'grainy-purple',
        name: 'Grainy Purple',
        gradient: grainy('linear-gradient(180deg, #352b59 0%, #6d648f 60%, #c8c4d6 100%)'),
        accent: '#8b7fc1',
    },
    {
        id: 'grainy-black',
        name: 'Grainy Black',
        gradient: grainy('linear-gradient(180deg, #141414 0%, #4d4d4d 58%, #b8b8b8 100%)'),
        accent: '#9a9a9a',
    },
];