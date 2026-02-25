# 🌾 Stardew Valley Guide - Web Application

A beautiful, user-friendly website for exploring and learning about Stardew Valley, featuring comprehensive guides, NPC information, crop data, and more.

## ✨ Features

### 🎨 **Beautiful Design**
- Modern, responsive design inspired by Stardew Valley's aesthetic
- Warm color palette with earth tones and soft gradients
- Smooth animations and transitions
- Mobile-friendly layout

### 📚 **Comprehensive Content**
- **6 Featured Guides**: Getting Started, Efficient Farming, Fishing, Mining, Love & Marriage, Money Making
- **8 NPCs**: Complete information on all bachelor/bachelorette options
- **15 Crops**: Organized by season with growth time, cost, and profit information

### 🔍 **Interactive Features**
- **Search Functionality**: Search guides by title, description, or tags
- **Season Filters**: Filter crops by season (Spring, Summer, Fall, Winter)
- **Modal Details**: Click "Learn More" on guides for detailed information
- **Responsive Navigation**: Hamburger menu for mobile devices
- **Contact Form**: Get in touch functionality

### ⌨️ **User-Friendly Features**
- Keyboard shortcut: **Ctrl+K** to focus search
- **Escape key** to close modals
- Smooth scrolling between sections
- Hover effects and visual feedback
- Accessibility-friendly design

## 📁 Project Structure

```
StardewGuide/
├── index.html       # Main HTML file with structure
├── styles.css       # Complete styling and animations
├── app.js          # Main JavaScript functionality
├── data.js         # All guide, NPC, and crop data
└── README.md       # This file
```

## 🚀 How to Use

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server or installation required!

2. **Navigation**
   - Use the top navigation bar to jump between sections
   - On mobile, click the hamburger menu icon

3. **Search Guides**
   - Click in the search bar and type your query
   - Press Enter or click the search button
   - Press **Ctrl+K** to quickly focus the search

4. **Learn More**
   - Click "Learn More →" on any guide card to open detailed information
   - Click the X or press Escape to close the modal

5. **Explore NPCs**
   - Browse all available NPCs with their birthdays and preferences
   - Hover over NPC cards for a zoom effect

6. **Filter Crops**
   - Click the season buttons to filter crops
   - View growth time, cost, profit, and profit margin for each crop

7. **Contact**
   - Scroll to the bottom to find the contact form
   - Fill in your details and send a message

## 🛠️ Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **No Dependencies**: Pure vanilla JavaScript - no frameworks needed!

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

Layout automatically adjusts for different screen sizes using CSS Media Queries.

## 🎯 Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge
- Opera

## 🌟 Key Features Explained

### Search System
- Real-time search across all guides
- Searches title, description, and tags
- Shows "No guides found" message if no matches

### Crop Information
- **Growth Days**: How many days to harvest
- **Cost**: Seed purchase price
- **Profit**: Base selling price
- **Profit Margin**: Profit minus cost (color-coded for easy reference)

### Modal System
- Click "Learn More" to open detailed guide
- Auto-closes when clicking outside
- Press Escape key to close

### Contact Form
- Form validation for required fields
- Success message with visual feedback
- Auto-resets after submission

## 📊 Data Included

### Guides (6 total)
- Getting Started
- Efficient Farming
- Fishing Guide
- Mining Mastery
- Love & Marriage
- Money Making Guide

### NPCs (8 total)
- Abigail, Haley, Sebastian, Elliott, Penny, Leah, Maru, Shane
- Each with birthday, location, and gift preferences

### Crops (15 total)
- Spring: Parsnip, Cauliflower, Potato, Garlic
- Summer: Tomato, Pepper, Melon, Corn
- Fall: Pumpkin, Cranberry, Eggplant, Yam
- Winter: Winter Seeds
- Special: Ancient Fruit, Starfruit

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #e07a5f;
    --secondary-color: #f8f6f1;
    --accent-color: #2d5016;
    /* ... more variables */
}
```

### Add More Content
1. Add new guides to `guidesData` array in `data.js`
2. Add NPCs to `npcsData` array
3. Add crops to `cropsData` array
4. The app will automatically display everything!

### Change Colors
- Primary color (buttons, highlights): `--primary-color`
- Accent color (text, headings): `--accent-color`
- Background colors: Various `--light-bg`, `--secondary-color`

## 📝 Tips for Users

1. **Best Crop Guide**: Ancient Fruit and Starfruit offer the highest profit margins
2. **Fishing**: Start at the beach for better fish early game
3. **Mining**: Always bring food and don't go below level 120 without restocking
4. **Relationships**: Gifts on birthdays count for 8 hearts instead of 1-3!
5. **Money**: Focus on high-value crops and use the greenhouse for year-round farming

## 🔧 Developer Notes

- No external libraries or frameworks used
- Semantic HTML5 markup
- Mobile-first CSS approach
- Modular JavaScript with clear function organization
- IntersectionObserver for efficient animation handling
- localStorage ready for future dark mode feature

## 🐛 Known Limitations

- Contact form doesn't actually send emails (would need backend)
- No dark mode yet (template ready in code)
- Data is hardcoded (no database integration)

## 🚀 Future Enhancements

- [ ] Dark mode toggle
- [ ] User account system
- [ ] Favorites/bookmarks
- [ ] NPC relationship calculator
- [ ] Profit calculator for crops
- [ ] Community forum
- [ ] Mobile app version
- [ ] Multi-language support

## 📄 License

This is a fan-made educational project. Stardew Valley is created by ConcernedApe.

## 🤝 Contributing

Feel free to fork and improve this project! Some ways to contribute:
- Add more guides
- Improve styling
- Add new features
- Fix bugs
- Improve performance

## 📞 Support

For issues or suggestions, check the code or create an issue.

---

**Happy Farming!** 🌾💚

Made with love for Stardew Valley fans.
