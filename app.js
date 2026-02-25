// Stardew Valley Guide - Main Application

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const guidesContainer = document.getElementById('guidesContainer');
const npcContainer = document.getElementById('npcContainer');
const cropsContainer = document.getElementById('cropsContainer');
const guideModal = document.getElementById('guideModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contactForm');

let currentSeason = 'all';

// ==================== Navigation ====================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== Guides Rendering ====================
function renderGuides(data = guidesData) {
    guidesContainer.innerHTML = '';
    data.forEach(guide => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">${guide.emoji}</div>
            <div class="card-body">
                <h3 class="card-title">${guide.title}</h3>
                <p class="card-description">${guide.description}</p>
                <div>
                    ${guide.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
                <button class="learn-more-btn" onclick="openGuideModal('${guide.id}')">Learn More →</button>
            </div>
        `;
        guidesContainer.appendChild(card);
    });
}

// ==================== NPC Rendering ====================
function renderNPCs() {
    npcContainer.innerHTML = '';
    npcsData.forEach(npc => {
        const card = document.createElement('div');
        card.className = 'npc-card';
        card.innerHTML = `
            <div class="npc-emoji">${npc.emoji}</div>
            <div class="npc-info">
                <h3 class="npc-name">${npc.name}</h3>
                <p class="npc-schedule">📅 ${npc.birthday}</p>
                <p class="npc-schedule">📍 ${npc.location}</p>
                <div>
                    <strong style="font-size: 0.9rem; color: #2d5016;">Loves:</strong>
                    ${npc.preferences.map(pref => `<div class="preference-badge">${pref}</div>`).join('')}
                </div>
            </div>
        `;
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'scale(1.08)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1)';
        });
        npcContainer.appendChild(card);
    });
}

// ==================== Crops Rendering ====================
function renderCrops(season = 'all') {
    cropsContainer.innerHTML = '';
    let filteredCrops = cropsData;

    if (season !== 'all') {
        filteredCrops = cropsData.filter(crop => crop.season === season || crop.season === 'all');
    }

    if (filteredCrops.length === 0) {
        cropsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2rem; color: #999;">No crops available for this season</p>';
        return;
    }

    filteredCrops.forEach(crop => {
        const card = document.createElement('div');
        card.className = 'crop-card';
        const profitMargin = crop.profit - crop.cost;
        card.innerHTML = `
            <div class="crop-emoji">${crop.emoji}</div>
            <div class="crop-info">
                <h3 class="crop-name">${crop.name}</h3>
                <div class="crop-details">
                    <div class="crop-detail-item">
                        <span class="crop-detail-label">Growth:</span>
                        <span>${crop.growthDays} days</span>
                    </div>
                    <div class="crop-detail-item">
                        <span class="crop-detail-label">Cost:</span>
                        <span>💰${crop.cost}</span>
                    </div>
                    <div class="crop-detail-item">
                        <span class="crop-detail-label">Profit:</span>
                        <span>💰${crop.profit}</span>
                    </div>
                    <div class="crop-detail-item">
                        <span class="crop-detail-label">Margin:</span>
                        <span style="color: ${profitMargin > 100 ? '#2d5016' : profitMargin > 50 ? '#e07a5f' : '#999'};">
                            💰${profitMargin}
                        </span>
                    </div>
                </div>
            </div>
        `;
        cropsContainer.appendChild(card);
    });
}

// ==================== Modal Functions ====================
function openGuideModal(guideId) {
    const guide = guidesData.find(g => g.id == guideId);
    if (guide) {
        modalBody.innerHTML = guide.content;
        guideModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    guideModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);
guideModal.addEventListener('click', (e) => {
    if (e.target === guideModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ==================== Search Functionality ====================
function searchGuides(query) {
    const filtered = guidesData.filter(guide => {
        const titleMatch = guide.title.toLowerCase().includes(query.toLowerCase());
        const descMatch = guide.description.toLowerCase().includes(query.toLowerCase());
        const tagsMatch = guide.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));
        return titleMatch || descMatch || tagsMatch;
    });
    renderGuides(filtered.length > 0 ? filtered : guidesData);
    
    if (query.length > 0 && filtered.length === 0) {
        guidesContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; font-size: 1.1rem; color: #999;">No guides found for "' + query + '"</div>';
    }
}

searchBtn.addEventListener('click', () => {
    searchGuides(searchInput.value);
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        searchGuides(searchInput.value);
    }
});

searchInput.addEventListener('input', (e) => {
    if (e.target.value === '') {
        renderGuides();
    }
});

// ==================== Crop Filters ====================
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        e.target.classList.add('active');
        // Update current season and render crops
        currentSeason = e.target.dataset.season;
        renderCrops(currentSeason);
    });
});

// ==================== Contact Form ====================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simulate form submission (in real app, send to backend)
    console.log('Form submitted:', { name, email, message });
    
    // Show success message
    const btn = contactForm.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.backgroundColor = '#2d5016';
    
    // Reset form
    contactForm.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
    }, 3000);
});

// ==================== Smooth Scroll Enhancement ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// ==================== Add animation on scroll ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards on load
document.querySelectorAll('.card, .npc-card, .crop-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// ==================== Initialize App ====================
function init() {
    renderGuides();
    renderNPCs();
    renderCrops();
    console.log('Stardew Valley Guide initialized successfully!');
}

// Run init when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// ==================== Performance Optimization ====================
// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle responsive layout changes
const handleResize = debounce(() => {
    console.log('Window resized');
}, 250);

window.addEventListener('resize', handleResize);

// ==================== Dark Mode Ready (Future Feature) ====================
// Check for saved dark mode preference
const darkModePreference = localStorage.getItem('darkMode');
if (darkModePreference === 'true') {
    // enableDarkMode(); // Implement when adding dark mode
}
