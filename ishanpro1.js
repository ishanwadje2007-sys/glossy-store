const products = [
    // 🥬 Fruits & Vegetables
    {
        id: "fv001",
        name: "Organic Bananas",
        category: "Fruits & Vegetables",
        price: 1.29,
        unit: "bunch",
        emoji: "🍌",
        description: "Sweet, perfectly ripened organic bananas. Great for smoothies, snacking, or baking.",
        inStock: true,
        rating: 4.8
    },
    {
        id: "fv002",
        name: "Fresh Strawberries",
        category: "Fruits & Vegetables",
        price: 3.99,
        unit: "lb",
        emoji: "🍓",
        description: "Juicy, hand-picked strawberries bursting with flavor. Perfect for desserts and salads.",
        inStock: true,
        rating: 4.7
    },
    {
        id: "fv003",
        name: "Avocados",
        category: "Fruits & Vegetables",
        price: 1.99,
        unit: "each",
        emoji: "🥑",
        description: "Creamy Hass avocados, ready to eat. Ideal for guacamole, toast, or salads.",
        inStock: true,
        rating: 4.6
    },
    {
        id: "fv004",
        name: "Baby Spinach",
        category: "Fruits & Vegetables",
        price: 2.49,
        unit: "bag",
        emoji: "🥬",
        description: "Tender baby spinach leaves, triple-washed and ready for salads or cooking.",
        inStock: true,
        rating: 4.5
    },
    {
        id: "fv005",
        name: "Red Bell Peppers",
        category: "Fruits & Vegetables",
        price: 1.79,
        unit: "each",
        emoji: "🫑",
        description: "Crisp, sweet red bell peppers. Perfect for stir-fries, salads, and stuffing.",
        inStock: true,
        rating: 4.4
    },

    // 🥛 Dairy & Eggs
    {
        id: "de001",
        name: "Whole Milk",
        category: "Dairy & Eggs",
        price: 3.49,
        unit: "gallon",
        emoji: "🥛",
        description: "Farm-fresh whole milk with rich, creamy taste. Vitamin D fortified.",
        inStock: true,
        rating: 4.7
    },
    {
        id: "de002",
        name: "Free-Range Eggs",
        category: "Dairy & Eggs",
        price: 4.99,
        unit: "dozen",
        emoji: "🥚",
        description: "Cage-free, pasture-raised eggs from happy hens. Rich golden yolks.",
        inStock: true,
        rating: 4.9
    },
    {
        id: "de003",
        name: "Greek Yogurt",
        category: "Dairy & Eggs",
        price: 5.29,
        unit: "32oz",
        emoji: "🫙",
        description: "Thick, protein-rich Greek yogurt. Perfect with fruit and granola.",
        inStock: true,
        rating: 4.6
    },
    {
        id: "de004",
        name: "Cheddar Cheese",
        category: "Dairy & Eggs",
        price: 4.49,
        unit: "8oz",
        emoji: "🧀",
        description: "Sharp aged cheddar cheese block. Great for sandwiches and cooking.",
        inStock: true,
        rating: 4.5
    },
    {
        id: "de005",
        name: "Butter",
        category: "Dairy & Eggs",
        price: 3.99,
        unit: "lb",
        emoji: "🧈",
        description: "European-style unsalted butter. Perfect for baking and cooking.",
        inStock: false,
        rating: 4.8
    },

    // 🥖 Bakery
    {
        id: "bk001",
        name: "Sourdough Bread",
        category: "Bakery",
        price: 4.99,
        unit: "loaf",
        emoji: "🍞",
        description: "Artisan sourdough with a crispy crust and tangy, chewy interior.",
        inStock: true,
        rating: 4.9
    },
    {
        id: "bk002",
        name: "Croissants",
        category: "Bakery",
        price: 5.49,
        unit: "4-pack",
        emoji: "🥐",
        description: "Flaky, buttery French-style croissants. Baked fresh daily.",
        inStock: true,
        rating: 4.8
    },
    {
        id: "bk003",
        name: "Bagels",
        category: "Bakery",
        price: 3.99,
        unit: "6-pack",
        emoji: "🥯",
        description: "New York-style bagels, boiled then baked. Perfect toasted with cream cheese.",
        inStock: true,
        rating: 4.5
    },
    {
        id: "bk004",
        name: "Chocolate Muffins",
        category: "Bakery",
        price: 4.29,
        unit: "4-pack",
        emoji: "🧁",
        description: "Rich double-chocolate muffins with chocolate chip chunks.",
        inStock: true,
        rating: 4.6
    },
    {
        id: "bk005",
        name: "Whole Wheat Tortillas",
        category: "Bakery",
        price: 2.99,
        unit: "8-pack",
        emoji: "🫓",
        description: "Soft whole wheat flour tortillas. Perfect for wraps and burritos.",
        inStock: true,
        rating: 4.3
    },

    // 🥤 Beverages
    {
        id: "bv001",
        name: "Orange Juice",
        category: "Beverages",
        price: 4.49,
        unit: "64oz",
        emoji: "🧃",
        description: "Not-from-concentrate, freshly squeezed orange juice. No added sugar.",
        inStock: true,
        rating: 4.7
    },
    {
        id: "bv002",
        name: "Sparkling Water",
        category: "Beverages",
        price: 5.99,
        unit: "12-pack",
        emoji: "💧",
        description: "Naturally carbonated mineral water. Refreshing with zero calories.",
        inStock: true,
        rating: 4.4
    },
    {
        id: "bv003",
        name: "Cold Brew Coffee",
        category: "Beverages",
        price: 6.99,
        unit: "32oz",
        emoji: "☕",
        description: "Smooth, slow-steeped cold brew concentrate. Bold flavor, low acidity.",
        inStock: true,
        rating: 4.8
    },
    {
        id: "bv004",
        name: "Green Tea",
        category: "Beverages",
        price: 3.99,
        unit: "20 bags",
        emoji: "🍵",
        description: "Premium Japanese sencha green tea bags. Light and refreshing.",
        inStock: true,
        rating: 4.5
    },
    {
        id: "bv005",
        name: "Almond Milk",
        category: "Beverages",
        price: 3.79,
        unit: "64oz",
        emoji: "🥜",
        description: "Unsweetened vanilla almond milk. Dairy-free and delicious.",
        inStock: true,
        rating: 4.3
    },

    // 🍿 Snacks
    {
        id: "sn001",
        name: "Mixed Nuts",
        category: "Snacks",
        price: 7.99,
        unit: "16oz",
        emoji: "🥜",
        description: "Roasted and lightly salted mixed nuts. Almonds, cashews, pecans, and walnuts.",
        inStock: true,
        rating: 4.7
    },
    {
        id: "sn002",
        name: "Dark Chocolate Bar",
        category: "Snacks",
        price: 3.49,
        unit: "3.5oz",
        emoji: "🍫",
        description: "72% cacao single-origin dark chocolate. Rich and smooth.",
        inStock: true,
        rating: 4.8
    },
    {
        id: "sn003",
        name: "Tortilla Chips",
        category: "Snacks",
        price: 3.29,
        unit: "13oz",
        emoji: "🌮",
        description: "Stone-ground organic corn tortilla chips. Lightly salted, perfectly crispy.",
        inStock: true,
        rating: 4.4
    },
    {
        id: "sn004",
        name: "Trail Mix",
        category: "Snacks",
        price: 5.99,
        unit: "12oz",
        emoji: "🍿",
        description: "Energizing trail mix with dried fruits, nuts, seeds, and dark chocolate.",
        inStock: true,
        rating: 4.5
    },
    {
        id: "sn005",
        name: "Rice Crackers",
        category: "Snacks",
        price: 2.99,
        unit: "3.5oz",
        emoji: "🍘",
        description: "Crispy Japanese-style rice crackers with soy glaze. Gluten-free.",
        inStock: true,
        rating: 4.2
    },

    // 🥫 Pantry Staples
    {
        id: "ps001",
        name: "Extra Virgin Olive Oil",
        category: "Pantry Staples",
        price: 8.99,
        unit: "16oz",
        emoji: "🫒",
        description: "Cold-pressed extra virgin olive oil from Mediterranean olives. Rich and fruity.",
        inStock: true,
        rating: 4.9
    },
    {
        id: "ps002",
        name: "Basmati Rice",
        category: "Pantry Staples",
        price: 4.49,
        unit: "2lb",
        emoji: "🍚",
        description: "Aged premium basmati rice. Long grain, fluffy, and aromatic.",
        inStock: true,
        rating: 4.7
    },
    {
        id: "ps003",
        name: "Pasta — Penne",
        category: "Pantry Staples",
        price: 1.99,
        unit: "16oz",
        emoji: "🍝",
        description: "Bronze-cut Italian penne pasta. Perfect texture for holding sauces.",
        inStock: true,
        rating: 4.5
    },
    {
        id: "ps004",
        name: "Canned Tomatoes",
        category: "Pantry Staples",
        price: 2.29,
        unit: "28oz",
        emoji: "🍅",
        description: "San Marzano-style whole peeled tomatoes. Ideal for sauces and soups.",
        inStock: true,
        rating: 4.6
    },
    {
        id: "ps005",
        name: "Honey",
        category: "Pantry Staples",
        price: 6.49,
        unit: "12oz",
        emoji: "🍯",
        description: "Raw, unfiltered wildflower honey. Pure and naturally sweet.",
        inStock: true,
        rating: 4.8
    }
];

module.exports = products;
