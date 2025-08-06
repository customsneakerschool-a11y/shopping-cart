// Products Data - Custom Sneaker Collection and Specialized Products
const products = [
    // Custom Sneaker Collection (1 of 1 Concepts)
    {
        id: 1,
        name: "Spray Paint",
        category: "sneakers",
        price: 329.00,
        description: "Unique 1 of 1 custom sneaker concept with spray paint design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "spray-paint-concept.jpg"
    },
    {
        id: 2,
        name: "Purple Haze",
        category: "sneakers",
        price: 309.00,
        description: "Unique 1 of 1 custom sneaker concept with purple haze design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "purple-haze-concept.jpg"
    },
    {
        id: 3,
        name: "Lime Rush",
        category: "sneakers",
        price: 309.00,
        description: "Unique 1 of 1 custom sneaker concept with lime rush design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "lime-rush-concept.jpg"
    },
    {
        id: 4,
        name: "Cartoony",
        category: "sneakers",
        price: 319.00,
        description: "Unique 1 of 1 custom sneaker concept with cartoon design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "cartoony-concept.jpg"
    },
    {
        id: 5,
        name: "Retro Love",
        category: "sneakers",
        price: 309.00,
        description: "Unique 1 of 1 custom sneaker concept with retro love design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "retro-love-concept.jpg"
    },
    {
        id: 6,
        name: "Toonish",
        category: "sneakers",
        price: 319.00,
        description: "Unique 1 of 1 custom sneaker concept with toonish design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "toonish-concept.jpg"
    },
    {
        id: 7,
        name: "Pink Rainbow",
        category: "sneakers",
        price: 309.00,
        description: "Unique 1 of 1 custom sneaker concept with pink rainbow design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "pink-rainbow-concept.jpg"
    },
    {
        id: 8,
        name: "Bloom Harmony",
        category: "sneakers",
        price: 409.00,
        description: "Unique 1 of 1 custom sneaker concept with bloom harmony design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "bloom-harmony-concept.jpg"
    },
    {
        id: 9,
        name: "Heritage Craft",
        category: "sneakers",
        price: 425.00,
        description: "Unique 1 of 1 custom sneaker concept with heritage craft design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "heritage-craft-concept.jpg"
    },
    {
        id: 10,
        name: "Frozen Legacy",
        category: "sneakers",
        price: 389.00,
        description: "Unique 1 of 1 custom sneaker concept with frozen legacy design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "frozen-legacy-concept.jpg"
    },
    {
        id: 11,
        name: "Desert Warrior",
        category: "sneakers",
        price: 425.00,
        description: "Unique 1 of 1 custom sneaker concept with desert warrior design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "desert-warrior-concept.jpg"
    },
    {
        id: 12,
        name: "Astral Scrolls",
        category: "sneakers",
        price: 410.00,
        description: "Unique 1 of 1 custom sneaker concept with astral scrolls design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "astral-scrolls-concept.jpg"
    },
    {
        id: 13,
        name: "Celestial Navigator",
        category: "sneakers",
        price: 455.00,
        description: "Unique 1 of 1 custom sneaker concept with celestial navigator design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "celestial-navigator-concept.jpg"
    },
    {
        id: 14,
        name: "DNA Genesis",
        category: "sneakers",
        price: 415.00,
        description: "Unique 1 of 1 custom sneaker concept with DNA genesis design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "dna-genesis-concept.jpg"
    },
    {
        id: 15,
        name: "Ocean Depths",
        category: "sneakers",
        price: 325.00,
        description: "Unique 1 of 1 custom sneaker concept with ocean depths design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "ocean-depths-concept.jpg"
    },
    {
        id: 16,
        name: "Game Overdrive",
        category: "sneakers",
        price: 435.00,
        description: "Unique 1 of 1 custom sneaker concept with game overdrive design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "game-overdrive-concept.jpg"
    },
    {
        id: 17,
        name: "Redline Rebellion",
        category: "sneakers",
        price: 425.00,
        description: "Unique 1 of 1 custom sneaker concept with redline rebellion design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "redline-rebellion-concept.jpg"
    },
    {
        id: 18,
        name: "Urban Oni",
        category: "sneakers",
        price: 455.00,
        description: "Unique 1 of 1 custom sneaker concept with urban oni design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "urban-oni-concept.jpg"
    },
    {
        id: 19,
        name: "Duality Light Shadow",
        category: "sneakers",
        price: 405.00,
        description: "Unique 1 of 1 custom sneaker concept with duality light shadow design",
        image: "👟",
        stock: 1,
        type: "sneaker",
        sizes: {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        },
        conceptImage: "duality-light-shadow-concept.jpg"
    },

    // Digital Design Service
    {
        id: 20,
        name: "Digital Design Consultation",
        category: "services",
        price: 19.99,
        description: "Professional digital design consultation for custom sneakers",
        image: "🎨",
        stock: 999,
        type: "service",
        serviceType: "digital-design"
    },

    // Course Subscriptions
    {
        id: 21,
        name: "7-Day Trial Course Access",
        category: "courses",
        price: 7.00,
        description: "7-day trial access to the complete custom sneaker course",
        image: "📚",
        stock: 999,
        type: "subscription",
        subscriptionType: "trial",
        trialDays: 7,
        monthlyPrice: 47.00
    },
    {
        id: 22,
        name: "Exclusive Course Access",
        category: "courses",
        price: 47.00,
        description: "Monthly access to the complete custom sneaker course",
        image: "📚",
        stock: 999,
        type: "subscription",
        subscriptionType: "monthly",
        monthlyPrice: 47.00
    },
    {
        id: 23,
        name: "VIP Course Access",
        category: "courses",
        price: 97.00,
        description: "VIP monthly access with exclusive content and support",
        image: "👑",
        stock: 999,
        type: "subscription",
        subscriptionType: "vip",
        monthlyPrice: 97.00
    }
];

// Product categories for filtering
const categories = [
    { value: "sneakers", label: "Custom Sneakers" },
    { value: "services", label: "Services" },
    { value: "courses", label: "Courses" }
];

// Export products for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, categories };
} 