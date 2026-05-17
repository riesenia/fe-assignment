/**
 * Application Configuration
 */

export const CONFIG = {
    API_BASE_URL: "https://fe-assignment-api.ygnaaac.deno.net",
    _TEST_MODE: "static",
    // Development mode - caches API responses locally
    DEV_MODE: true, // Set to false for production
    DEV_CACHE_DURATION: 24 * 60 * 60 * 1000, // 1 day in milliseconds
    MOCKS: {
        banner: {
            title: "Mega výpredaj vŕtačiek Metabojjjjjjjjjjjjjjjjjjjjjjjjj",
            description:
                "Objavte špičkové vŕtačky R-driller so zľavami až do 40 %. Spoľahlivý výkon, precízne spracovanie a dlhá životnosť, na ktorú sa môžete spoľahnúť pri každom projekte. Ideálne pre domácich majstrov aj profesionálov",
            ctaText: "Zobraziť celú ponuku",
            imageUrl: "https://placehold.co/1600x569/1a1a1a/white?text=Banner+Image",
            link: "/products?category=metabo-drills",
            linkTarget: "_self",
        },
        ctaBanner: {
            title: "Získajte tajnú ponuku Dewalt na váš e-mail",
            description:
                "Exkluzívna a tajná ponuka výkonných a spoľahlivých vŕtačiek navrhnutých pre domácich majstrov aj profesionálov. Psst! Len pre vás.",
            ctaText: "Získať tajnú ponuku",
            imageUrl: "https://placehold.co/640x540/2a2a2a/white?text=Dewalt+Offer",
        },
        products: [
            {
                id: "1",
                name: "Dewalt Pro 700 Max",
                sku: "DHP453RFE",
                rating: 4,
                reviewCount: 18,
                originalPrice: 278,
                salePrice: 268.1,
                priceWithoutVAT: 255.7,
                currency: "€",
                stock: "Na sklade viac ako 5ks",
                imageUrl: "https://placehold.co/300x200/f0f0f0/333?text=Dewalt+Pro+700",
                badges: [
                    {
                        type: "discount",
                        label: "-27%",
                    },
                    {
                        type: "new",
                        label: "Novinka",
                    },
                ],
                link: "/product/dewalt-pro-700-max",
            },
            {
                id: "2",
                name: "Metabo 600 Heavy tools",
                sku: "DHP453RFE",
                rating: 3,
                reviewCount: 17,
                originalPrice: 198.84,
                salePrice: 129.8,
                priceWithoutVAT: 108.4,
                currency: "€",
                stock: "Na sklade viac ako 5ks",
                imageUrl: "https://placehold.co/300x200/f0f0f0/333?text=Metabo+600",
                badges: [
                    {
                        type: "discount",
                        label: "-43%",
                    },
                ],
                link: "/product/metabo-600-heavy-tools",
            },
        ],
        categories: [
            {
                id: "elektricke-naradie",
                name: "Elektrické náradie",
                productCount: 12,
                subcategories: [
                    {
                        name: "Elektrické vŕtačky",
                        link: "/category/elektricke-naradie/vrtacky",
                    },
                    {
                        name: "Elektrické skrutkovače",
                        link: "/category/elektricke-naradie/skrutkovace",
                    },
                    {
                        name: "Elektrické vrtáky",
                        link: "/category/elektricke-naradie/vrtaky",
                    },
                ],
                imageUrl: "https://placehold.co/400x400/1a1a1a/white?text=Elektricke+naradie",
                ctaText: "Všetky kategórie",
                link: "/category/elektricke-naradie",
            },
            {
                id: "zahrada-a-les",
                name: "Záhrada a Les",
                productCount: 45,
                subcategories: [
                    {
                        name: "Náradie pre prácu v lese",
                        link: "/category/zahrada-a-les/naradie-pre-les",
                    },
                    {
                        name: "Reťazové píly",
                        link: "/category/zahrada-a-les/retazove-pily",
                    },
                    {
                        name: "Nožnice na trávu",
                        link: "/category/zahrada-a-les/noznice-na-travu",
                    },
                    {
                        name: "Záhradné kosačky",
                        link: "/category/zahrada-a-les/kosacky",
                    },
                    {
                        name: "Záhradné traktory",
                        link: "/category/zahrada-a-les/traktory",
                    },
                    {
                        name: "Zastrihávač kríkov",
                        link: "/category/zahrada-a-les/zastihavac-kriov",
                    },
                ],
                imageUrl: "https://placehold.co/600x400/2a5a2a/white?text=Zahrada",
                ctaText: "Všetky kategórie",
                link: "/category/zahrada-a-les",
            },
            {
                id: "cistenie-a-upratovanie",
                name: "Čistenie a upratovanie",
                productCount: 66,
                subcategories: [
                    {
                        name: "Zametače a metly",
                        link: "/category/cistenie-a-upratovanie/zametace",
                    },
                    {
                        name: "Čističky vzduchu",
                        link: "/category/cistenie-a-upratovanie/cisticky-vzduchu",
                    },
                    {
                        name: "Čističe na okná",
                        link: "/category/cistenie-a-upratovanie/cistice-na-okna",
                    },
                    {
                        name: "Vedrá a mop systémy",
                        link: "/category/cistenie-a-upratovanie/vedra-a-mopy",
                    },
                    {
                        name: "Vysávače a príslušenstvo",
                        link: "/category/cistenie-a-upratovanie/vysavace",
                    },
                    {
                        name: "Čistiace kefy a hubky",
                        link: "/category/cistenie-a-upratovanie/kefy-a-hubky",
                    },
                ],
                imageUrl: "https://placehold.co/600x400/3a3a6a/white?text=Cistenie",
                ctaText: "Všetky kategórie",
                link: "/category/cistenie-a-upratovanie",
            },
            {
                id: "rucne-naradie",
                name: "Ručne náradie",
                productCount: 18,
                subcategories: [
                    {
                        name: "Gola sady",
                        link: "/category/rucne-naradie/gola-sady",
                    },
                    {
                        name: "Sady ručného náradia",
                        link: "/category/rucne-naradie/sady",
                    },
                    {
                        name: "Meranie a značenie",
                        link: "/category/rucne-naradie/meranie",
                    },
                ],
                imageUrl: "https://placehold.co/400x400/4a4a4a/white?text=Rucne+naradie",
                ctaText: "Všetky kategórie",
                link: "/category/rucne-naradie",
            },
            {
                id: "prislusenstvo",
                name: "Príslušenstvo",
                productCount: 35,
                subcategories: [
                    {
                        name: "Kľúče",
                        link: "/category/prislusenstvo/kluce",
                    },
                    {
                        name: "Kladivá",
                        link: "/category/prislusenstvo/kladiva",
                    },
                    {
                        name: "Skrutkovače",
                        link: "/category/prislusenstvo/skrutkovace",
                    },
                    {
                        name: "Metre",
                        link: "/category/prislusenstvo/metre",
                    },
                    {
                        name: "Lasery",
                        link: "/category/prislusenstvo/lasery",
                    },
                    {
                        name: "Okuliare",
                        link: "/category/prislusenstvo/okuliare",
                    },
                    {
                        name: "Brúsne papiere",
                        link: "/category/prislusenstvo/brusne-papiere",
                    },
                    {
                        name: "Rezné kotúče",
                        link: "/category/prislusenstvo/rezne-kotuce",
                    },
                    {
                        name: "Vysokotlakové čističe",
                        link: "/category/prislusenstvo/vysokotlakove-cistice",
                    },
                ],
                imageUrl: "https://placehold.co/400x800/5a5a5a/white?text=Prislusenstvo",
                ctaText: "Všetky kategórie",
                link: "/category/prislusenstvo",
            },
        ],
    },
};
