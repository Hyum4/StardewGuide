// Stardew Valley Guide Data

const guidesData = [
    {
        id: 1,
        title: "Getting Started",
        emoji: "🌱",
        description: "Learn the basics of farming and how to start your first day in Stardew Valley.",
        tags: ["Beginner", "Farming"],
        content: `
            <h3 class="modal-title">Getting Started in Stardew Valley</h3>
            <p class="modal-text">Welcome to Stardew Valley! Here are the essential tips to begin your adventure:</p>
            <p class="modal-text"><strong>1. First Day Tips:</strong></p>
            <ul class="modal-text">
                <li>Clear your farm of debris to gather wood and stone</li>
                <li>Meet the townspeople to understand your community</li>
                <li>Plant your first crops by summer</li>
            </ul>
            <p class="modal-text"><strong>2. Energy Management:</strong> Your energy is essential! Eat food to restore it. Sleep by 2 AM or you'll pass out.</p>
            <p class="modal-text"><strong>3. Money:</strong> Sell crops and items to earn money. Reinvest in better equipment and seeds.</p>
        `
    },
    {
        id: 2,
        title: "Efficient Farming",
        emoji: "🌾",
        description: "Master crop planning and maximize your profits with efficient farming strategies.",
        tags: ["Profitability", "Crops"],
        content: `
            <h3 class="modal-title">Efficient Farming Guide</h3>
            <p class="modal-text">Become a farming expert with these strategies:</p>
            <p class="modal-text"><strong>Crop Rotation:</strong> Plant seasonal crops to maximize year-round income.</p>
            <p class="modal-text"><strong>Quality Sprinklers:</strong> Invest in quality or iridium sprinklers to automate watering and save energy.</p>
            <p class="modal-text"><strong>Fertilizers:</strong> Use quality or deluxe fertilizers to increase crop quality and sell price.</p>
            <p class="modal-text"><strong>Ancient Fruit:</strong> Grow autumn seeds on your farm for maximum profitability.</p>
        `
    },
    {
        id: 3,
        title: "Fishing Guide",
        emoji: "🎣",
        description: "Become an expert angler and catch rare fish for profit and bundles.",
        tags: ["Fishing", "Profit"],
        content: `
            <h3 class="modal-title">Complete Fishing Guide</h3>
            <p class="modal-text">Master the art of fishing in Stardew Valley:</p>
            <p class="modal-text"><strong>Best Fishing Spots:</strong></p>
            <ul class="modal-text">
                <li>Beach: Best fish south of town</li>
                <li>Mountain Lake: Freshwater fish</li>
                <li>Forest Pond: Green algae and rare fish</li>
            </ul>
            <p class="modal-text"><strong>Fishing Tips:</strong> Buy better rods and tackle to catch higher quality fish. Fish daily to level up your fishing skill.</p>
        `
    },
    {
        id: 4,
        title: "Mining Mastery",
        emoji: "⛏️",
        description: "Discover the depths of mines and collect valuable minerals and gems.",
        tags: ["Mining", "Exploration"],
        content: `
            <h3 class="modal-title">Mining Mastery Guide</h3>
            <p class="modal-text">Become a master miner with these tips:</p>
            <p class="modal-text"><strong>Mine Levels:</strong></p>
            <ul class="modal-text">
                <li>Levels 1-40: Copper and tin</li>
                <li>Levels 41-80: Iron and gold</li>
                <li>Levels 81-120: Iridium and rare gems</li>
            </ul>
            <p class="modal-text"><strong>Equipment:</strong> Upgrade your pickaxe and sword regularly for faster mining and better combat.</p>
        `
    },
    {
        id: 5,
        title: "Love & Marriage",
        emoji: "💕",
        description: "Build relationships with NPCs and find your perfect spouse.",
        tags: ["Romance", "NPCs"],
        content: `
            <h3 class="modal-title">Love & Marriage Guide</h3>
            <p class="modal-text">Build lasting relationships in Stardew Valley:</p>
            <p class="modal-text"><strong>Getting Married:</strong> Reach hearts level 10 by giving gifts and spending time with your chosen NPC. Then craft or buy a bouquet.</p>
            <p class="modal-text"><strong>Gift Preferences:</strong> Learn each NPC's favorite items. Golden Star fruit, Amethyst, and Prismatic Shards are universally loved.</p>
            <p class="modal-text"><strong>Best Gifts:</strong> Watch the NPC schedules and give gifts on birthdays for 8 heart increase instead of the normal 1-3.</p>
        `
    },
    {
        id: 6,
        title: "Money Making Guide",
        emoji: "💰",
        description: "Learn the best strategies to maximize your income and build wealth.",
        tags: ["Profit", "Economy"],
        content: `
            <h3 class="modal-title">How to Make Lots of Money</h3>
            <p class="modal-text">Get rich fast with these proven strategies:</p>
            <p class="modal-text"><strong>Top Money Makers:</strong></p>
            <ul class="modal-text">
                <li>Ancient Fruit (Winter Seeds in greenhouse)</li>
                <li>Starfruit (Summer)</li>
                <li>Premium crops with deluxe fertilizer</li>
                <li>Wine & Spirits (processing)</li>
            </ul>
            <p class="modal-text"><strong>Farming Tips:</strong> Focus on high-value crops and use the greenhouse for year-round production.</p>
        `
    }
];

const npcsData = [
    {
        id: 1,
        name: "Abigail",
        emoji: "👩",
        location: "Library",
        birthday: "Spring 20",
        preferences: ["Amethyst", "Flute Block", "Void Mayonnaise"],
        schedules: "Usually at home or library"
    },
    {
        id: 2,
        name: "Haley",
        emoji: "💛",
        location: "Pierre's General Store",
        birthday: "Spring 14",
        preferences: ["Diamond", "Pink Cake", "Sunflower"],
        schedules: "Shopping or at home"
    },
    {
        id: 3,
        name: "Sebastian",
        emoji: "🖤",
        location: "Mountain",
        birthday: "Winter 10",
        preferences: ["Obsidian", "Void Egg", "Mushroom"],
        schedules: "Mountain or motorcycle spot"
    },
    {
        id: 4,
        name: "Elliott",
        emoji: "🔴",
        location: "Beach",
        birthday: "Winter 13",
        preferences: ["Pomegranate", "Red Snapper", "Starfish"],
        schedules: "Beach cabin"
    },
    {
        id: 5,
        name: "Penny",
        emoji: "🧡",
        location: "Trailer",
        birthday: "Winter 26",
        preferences: ["Amethyst", "Melon", "Poppy"],
        schedules: "Trailer or porch"
    },
    {
        id: 6,
        name: "Leah",
        emoji: "💚",
        location: "Forest",
        birthday: "Spring 23",
        preferences: ["Goat Cheese", "Walnut", "Yam"],
        schedules: "Forest cabin"
    },
    {
        id: 7,
        name: "Maru",
        emoji: "💜",
        location: "River",
        birthday: "Spring 10",
        preferences: ["Amethyst", "Iron Bar", "Quartz"],
        schedules: "Carpenter's shop"
    },
    {
        id: 8,
        name: "Shane",
        emoji: "💙",
        location: "Chicken Coop",
        birthday: "Winter 20",
        preferences: ["Beer", "Mayo", "Pepper Soup"],
        schedules: "Various locations"
    }
];

const cropsData = [
    // Spring Crops
    {
        id: 1,
        name: "Parsnip",
        emoji: "🥕",
        season: "spring",
        growthDays: 4,
        cost: 10,
        profit: 35,
        quality: "Common"
    },
    {
        id: 2,
        name: "Cauliflower",
        emoji: "🥦",
        season: "spring",
        growthDays: 12,
        cost: 80,
        profit: 175,
        quality: "Good"
    },
    {
        id: 3,
        name: "Potato",
        emoji: "🥔",
        season: "spring",
        growthDays: 6,
        cost: 25,
        profit: 80,
        quality: "Good"
    },
    {
        id: 4,
        name: "Garlic",
        emoji: "🧄",
        season: "spring",
        growthDays: 4,
        cost: 40,
        profit: 60,
        quality: "Common"
    },
    // Summer Crops
    {
        id: 5,
        name: "Tomato",
        emoji: "🍅",
        season: "summer",
        growthDays: 11,
        cost: 30,
        profit: 60,
        quality: "Good"
    },
    {
        id: 6,
        name: "Pepper",
        emoji: "🌶️",
        season: "summer",
        growthDays: 6,
        cost: 60,
        profit: 40,
        quality: "Good"
    },
    {
        id: 7,
        name: "Melon",
        emoji: "🍈",
        season: "summer",
        growthDays: 12,
        cost: 80,
        profit: 250,
        quality: "Excellent"
    },
    {
        id: 8,
        name: "Corn",
        emoji: "🌽",
        season: "summer",
        growthDays: 14,
        cost: 150,
        profit: 50,
        quality: "Good"
    },
    // Fall Crops
    {
        id: 9,
        name: "Pumpkin",
        emoji: "🎃",
        season: "fall",
        growthDays: 13,
        cost: 100,
        profit: 320,
        quality: "Excellent"
    },
    {
        id: 10,
        name: "Cranberry",
        emoji: "🫐",
        season: "fall",
        growthDays: 7,
        cost: 240,
        profit: 75,
        quality: "Good"
    },
    {
        id: 11,
        name: "Eggplant",
        emoji: "🍆",
        season: "fall",
        growthDays: 5,
        cost: 20,
        profit: 60,
        quality: "Common"
    },
    {
        id: 12,
        name: "Yam",
        emoji: "🍠",
        season: "fall",
        growthDays: 10,
        cost: 60,
        profit: 160,
        quality: "Good"
    },
    // Winter Crops
    {
        id: 13,
        name: "Winter Seed",
        emoji: "❄️",
        season: "winter",
        growthDays: 14,
        cost: 30,
        profit: 150,
        quality: "Excellent"
    },
    // Special Crops
    {
        id: 14,
        name: "Ancient Fruit",
        emoji: "🍇",
        season: "all",
        growthDays: 28,
        cost: 1000,
        profit: 550,
        quality: "Supreme"
    },
    {
        id: 15,
        name: "Starfruit",
        emoji: "⭐",
        season: "summer",
        growthDays: 13,
        cost: 400,
        profit: 750,
        quality: "Excellent"
    }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { guidesData, npcsData, cropsData };
}
