# 🌾 Quick Start Guide

## Your Stardew Valley Guide Website is Ready!

### ✅ What's Included

Your complete website includes:

```
✓ index.html       - Main website (semantically structured)
✓ styles.css       - Beautiful responsive design
✓ app.js          - All interactive functionality
✓ data.js         - 6 guides, 8 NPCs, 15 crops
✓ server.js       - Simple HTTP server for local testing
✓ README.md       - Complete documentation
```

### 🚀 How to Run Locally

#### Option 1: Using Node.js (Recommended)
```powershell
# Navigate to the StardewGuide folder
cd c:\StardewGuide

# Start the server
node server.js

# Then visit: http://localhost:8000
```

#### Option 2: Using Python 3
```powershell
cd c:\StardewGuide
python -m http.server 8000
# Visit: http://localhost:8000
```

#### Option 3: Using Live Server (VS Code Extension)
1. Install "Live Server" extension in VS Code
2. Right-click on index.html
3. Select "Open with Live Server"

#### Option 4: Double-click index.html
Simply double-click `index.html` to open it in your default browser!

---

### 🎯 Website Features at a Glance

#### 🔍 **Smart Search**
- Search guides by title, description, or tags
- Press **Ctrl+K** to quickly focus search

#### 📚 **6 Comprehensive Guides**
1. Getting Started - Perfect for beginners
2. Efficient Farming - Maximize profits
3. Fishing Guide - Catch rare fish
4. Mining Mastery - Explore the depths
5. Love & Marriage - Find your spouse
6. Money Making - Get rich fast

#### 👥 **8 NPC Profiles**
- Complete information for all romance options
- Birthday, location, and gift preferences
- Interactive cards with hover effects

#### 🌱 **15 Crops Database**
- 5 Season filters (Spring, Summer, Fall, Winter, All)
- Growth time, cost, profit, and profit margin
- Color-coded profitability indicators

#### 📩 **Contact Form**
- Beautiful contact section
- Form validation
- Success feedback

---

### 💡 User-Friendly Features

✨ **Smooth Interactions**
- Animated cards with hover effects
- Smooth scrolling between sections
- Modal pop-ups for detailed guides
- Keyboard shortcuts

📱 **Fully Responsive**
- Works perfectly on desktop, tablet, mobile
- Hamburger menu on small screens
- Touch-friendly buttons and spacing

⚡ **Performance Optimized**
- Pure vanilla JavaScript (no heavy frameworks)
- Efficient animations
- Fast loading
- Lazy rendering with IntersectionObserver

---

### 🎨 Design Highlights

**Color Scheme (Stardew Valley Inspired)**
- Primary: Warm orange (#e07a5f)
- Accent: Forest green (#2d5016)
- Background: Cream (#fffdf9)

**Typography**
- Clean, modern font stack
- Excellent readability
- Proper contrast ratios

**Animations**
- Floating hero icon
- Slide-in transitions
- Card elevations on hover
- Smooth fade effects

---

### 🔧 Customization Tips

#### Add More Guides
Edit `data.js`:
```javascript
const guidesData = [
    {
        id: 7,
        title: "Your Guide Title",
        emoji: "🎯",
        description: "Your description",
        tags: ["Tag1", "Tag2"],
        content: `<html content>`
    }
    // Add more...
];
```

#### Add More NPCs
```javascript
const npcsData = [
    {
        id: 9,
        name: "NPC Name",
        emoji: "👤",
        location: "Location",
        birthday: "Season Day",
        preferences: ["Gift1", "Gift2"],
        schedules: "Description"
    }
    // Add more...
];
```

#### Add More Crops
```javascript
const cropsData = [
    {
        id: 16,
        name: "Crop Name",
        emoji: "🌽",
        season: "summer", // or "all"
        growthDays: 14,
        cost: 100,
        profit: 300,
        quality: "Excellent"
    }
    // Add more...
];
```

#### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #your-color;
    --accent-color: #your-accent;
    --secondary-color: #your-secondary;
    /* Modify as needed */
}
```

---

### 📊 Key Features Breakdown

**Search System**
- Real-time filtering
- Searches across title, description, tags
- Shows "No results" message
- Keyboard support (Enter to search)

**Crop Filters**
- 5 season options
- Dynamic filtering
- Shows only relevant crops

**Modal System**
- Click "Learn More" to view details
- Close with X, Escape key, or outside click
- Smooth animations

**Responsive Navigation**
- Desktop: Full horizontal menu
- Mobile: Hamburger menu
- Smooth transitions

**Contact Integration**
- Form validation
- Success feedback
- Reset functionality

---

### 🎮 Try These Actions

1. **Search**: Type "farming" in the search bar
2. **Filter Crops**: Click different season buttons
3. **Learn More**: Click "Learn More →" on any guide
4. **Explore NPCs**: Hover over NPC cards for effects
5. **Mobile**: Resize your browser to test mobile layout
6. **Keyboard**: Press Ctrl+K to focus search

---

### 📋 Browser Compatibility

Tested and works on:
- ✅ Chrome/Chromium 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

---

### 🆘 Troubleshooting

**Server won't start?**
- Ensure Node.js is installed: `node --version`
- Check port 8000 isn't already in use
- Try a different port: `node server.js 3000`

**Styles not loading?**
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh the page (Ctrl+R)
- Make sure all files are in the same directory

**Search not working?**
- Check browser console for errors (F12)
- Ensure JavaScript is enabled
- Try refreshing the page

---

### 📚 File Reference

**index.html (300+ lines)**
- Semantic HTML5 structure
- Proper form markup
- Accessibility attributes
- 5 main sections + navbar + footer

**styles.css (700+ lines)**
- Mobile-first approach
- Flexbox + Grid layout
- Smooth animations
- Media queries for responsive design

**app.js (300+ lines)**
- Event listeners
- Search functionality
- Modal management
- Filter system
- Form handling
- Intersection Observer for animations

**data.js (100+ lines)**
- 6 comprehensive guides
- 8 NPC profiles with full details
- 15 crops with metrics
- Easily expandable format

**server.js (40+ lines)**
- Simple HTTP server
- MIME type handling
- 404 error page
- Perfect for local development

---

### 🚀 Going Live

To deploy to the web:

1. **GitHub Pages**
   - Push to GitHub
   - Enable GitHub Pages in settings
   - Website goes live instantly (no server.js needed)

2. **Netlify**
   - Connect your Git repository
   - Deploy automatically
   - Drag & drop upload option

3. **Traditional Hosting**
   - Upload files via FTP
   - No special requirements
   - Works on any web server

---

### 💬 Features Summary

| Feature | Status | Details |
|---------|--------|---------|
| Responsive Design | ✅ Complete | Mobile, tablet, desktop |
| Search System | ✅ Complete | Real-time filtering |
| Modal System | ✅ Complete | Detailed guide pop-ups |
| NPC Database | ✅ Complete | 8 NPCs with full info |
| Crop Database | ✅ Complete | 15 crops with metrics |
| Season Filters | ✅ Complete | 5 filter options |
| Contact Form | ✅ Complete | Working form |
| Animations | ✅ Complete | Smooth transitions |
| Dark Mode | 🔄 Ready | Template included |
| Account System | 🔄 Ready | Structure ready |

---

### 🎓 Learning Resources

This project demonstrates:
- Semantic HTML5
- Advanced CSS (Grid, Flexbox, Animations)
- Vanilla JavaScript ES6+
- DOM manipulation
- Event handling
- Form validation
- Responsive design
- Performance optimization
- Accessibility best practices

---

### 📞 Next Steps

1. **Run it locally**: `node server.js`
2. **Open your browser**: http://localhost:8000
3. **Explore the site**: Test all features
4. **Customize it**: Add your own content
5. **Deploy it**: Share with the world!

---

**Enjoy your beautiful Stardew Valley Guide website!** 🌾💚

Made with ❤️ for Stardew Valley fans everywhere.
