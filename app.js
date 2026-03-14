/**
 * 可爱换装小游戏 - AI图片版
 */

const PRESET_COLORS = [
    '#FFB6C1', '#FF69B4', '#FF1493', '#FF6347', '#FFA500',
    '#FFD700', '#32CD32', '#00CED1', '#4169E1', '#9370DB',
    '#8B4513', '#2F4F4F', '#FF6B6B', '#4ECDC4', '#95E1D3',
    '#F38181', '#AA96DA', '#FCBAD3', '#FFFFD2', '#A8E6CF'
];

const BACKGROUNDS = {
    pink: { name: '粉色', gradient: 'linear-gradient(180deg, #FFF8FB 0%, #FFF0F8 100%)' },
    blue: { name: '蓝色', gradient: 'linear-gradient(180deg, #F0F8FF 0%, #E0F0FF 100%)' },
    purple: { name: '紫色', gradient: 'linear-gradient(180deg, #F8F0FF 0%, #F0E0FF 100%)' },
    green: { name: '绿色', gradient: 'linear-gradient(180deg, #F0FFF8 0%, #E0FFF0 100%)' },
    yellow: { name: '黄色', gradient: 'linear-gradient(180deg, #FFFBF0 0%, #FFF5E0 100%)' },
    dark: { name: '深色', gradient: 'linear-gradient(180deg, #3A2F4A 0%, #2A1F3A 100%)' }
};

const EXPRESSIONS = {
    happy: { name: '开心', class: 'happy' },
    smile: { name: '微笑', class: 'smile' },
    wink: { name: '眨眼', class: 'wink' },
    surprised: { name: '惊讶', class: 'surprised' },
    love: { name: '喜欢', class: 'love' },
    sleepy: { name: '困倦', class: 'sleepy' }
};

const ASSETS = {
    hair: {
        long: { name: '长发飘飘', file: 'hair_long.png' },
        short: { name: '俏皮短发', file: 'hair_short.png' }
    },
    clothes: {
        cute: { name: '可爱连衣裙', file: 'dress_cute.png' },
        school: { name: '学院制服', file: 'dress_school.png' },
        sweater: { name: '温暖毛衣', file: 'dress_sweater.png' }
    },
    shoes: {
        ballet: { name: '芭蕾鞋', file: 'shoes_ballet.png' },
        sneakers: { name: '运动鞋', file: 'shoes_sneakers.png' }
    },
    accessories: {
        bow: { name: '蝴蝶结', file: 'accessories_bow.png' },
        glasses: { name: '眼镜', file: 'accessories_glasses.png' },
        none: { name: '无配饰', file: null }
    }
};

const state = {
    hair: { style: 'long', color: '#FFB6C1', hue: 0, saturate: 100, brightness: 100 },
    clothes: { style: 'cute', color: '#FF69B4', hue: 0, saturate: 100, brightness: 100 },
    shoes: { style: 'ballet', color: '#FF1493', hue: 0, saturate: 100, brightness: 100 },
    accessories: { style: 'bow', color: '#FFD700', hue: 0, saturate: 100, brightness: 100 },
    background: 'pink',
    expression: 'happy'
};

const elements = {
    characterWrapper: document.getElementById('character-wrapper'),
    characterContainer: document.getElementById('character-container'),
    sparkleContainer: document.getElementById('sparkle-container'),
    particleContainer: document.getElementById('particle-container'),
    layers: {
        hair: document.getElementById('character-hair'),
        dress: document.getElementById('character-dress'),
        shoes: document.getElementById('character-shoes'),
        accessories: document.getElementById('character-accessories')
    },
    tabs: document.querySelectorAll('.tab-btn'),
    panels: document.querySelectorAll('.category-panel'),
    saveBtn: document.getElementById('save-btn'),
    resetBtn: document.getElementById('reset-btn')
};

function init() {
    createColorGrids();
    setupTabs();
    setupOptionItems();
    setupSaveButton();
    setupResetButton();
    setupBackgroundSwitcher();
    setupExpressionSwitcher();
    applyFilters();
}

function createColorGrids() {
    const categories = ['hair', 'clothes', 'shoes', 'accessories'];
    categories.forEach(category => {
        const container = document.getElementById(`${category}-colors`);
        PRESET_COLORS.forEach(color => {
            const colorDiv = document.createElement('div');
            colorDiv.className = 'color-option';
            colorDiv.style.backgroundColor = color;
            colorDiv.dataset.color = color;
            colorDiv.dataset.category = category;
            colorDiv.addEventListener('click', () => selectColor(category, color, colorDiv));
            container.appendChild(colorDiv);
        });
        
        const customPicker = document.getElementById(`${category}-custom-color`);
        customPicker.addEventListener('input', (e) => selectColor(category, e.target.value));
    });
}

function setupTabs() {
    elements.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            elements.tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            elements.panels.forEach(p => p.classList.remove('active'));
            document.getElementById(`${category}-tab`).classList.add('active');
        });
    });
}

function setupOptionItems() {
    const optionItems = document.querySelectorAll('.option-item');
    optionItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            const key = item.dataset.key;
            selectStyle(category, key, item);
        });
    });
}

function setupBackgroundSwitcher() {
    const bgButtons = document.querySelectorAll('.bg-btn');
    bgButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const bg = btn.dataset.bg;
            state.background = bg;
            bgButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            elements.characterContainer.style.background = BACKGROUNDS[bg].gradient;
        });
    });
}

function setupExpressionSwitcher() {
    const exprButtons = document.querySelectorAll('.expr-btn');
    exprButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const expr = btn.dataset.expr;
            state.expression = expr;
            exprButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyExpression();
        });
    });
}

function selectStyle(category, key, element) {
    const oldStyle = state[category].style;
    state[category].style = key;
    
    // Update UI
    const container = document.getElementById(`${category}-options`);
    container.querySelectorAll('.option-item').forEach(item => item.classList.remove('selected'));
    element.classList.add('selected');
    
    // Update image if asset exists
    if (category !== 'accessories' || key !== 'none') {
        const layer = elements.layers[category === 'clothes' ? 'dress' : category];
        const asset = ASSETS[category][key];
        
        if (asset && asset.file) {
            // Add transition effect
            layer.classList.add('changing');
            
            // Create temporary image to preload
            const tempImg = new Image();
            tempImg.onload = () => {
                layer.src = `assets/${asset.file}`;
                setTimeout(() => layer.classList.remove('changing'), 500);
            };
            tempImg.src = `assets/${asset.file}`;
        }
    }
    
    // Handle accessories visibility
    if (category === 'accessories') {
        const accLayer = elements.layers.accessories;
        if (key === 'none') {
            accLayer.style.opacity = '0';
        } else {
            accLayer.style.opacity = '1';
            const asset = ASSETS.accessories[key];
            if (asset && asset.file) {
                accLayer.classList.add('changing');
                const tempImg = new Image();
                tempImg.onload = () => {
                    accLayer.src = `assets/${asset.file}`;
                    setTimeout(() => accLayer.classList.remove('changing'), 500);
                };
                tempImg.src = `assets/${asset.file}`;
            }
        }
    }
    
    // Add bounce effect
    elements.characterWrapper.classList.add('bounce-effect');
    setTimeout(() => elements.characterWrapper.classList.remove('bounce-effect'), 500);
    
    // Add sparkle effect
    createSparkles();
}

function selectColor(category, color, element) {
    state[category].color = color;
    
    if (element) {
        const container = document.getElementById(`${category}-colors`);
        container.querySelectorAll('.color-option').forEach(item => item.classList.remove('selected'));
        element.classList.add('selected');
    }
    
    // Calculate filter values based on color
    const filterValues = colorToFilter(color);
    state[category].hue = filterValues.hue;
    state[category].saturate = filterValues.saturate;
    state[category].brightness = filterValues.brightness;
    
    applyFilters();
}

function colorToFilter(hexColor) {
    // Convert hex to RGB
    const r = parseInt(hexColor.slice(1, 3), 16) / 255;
    const g = parseInt(hexColor.slice(3, 5), 16) / 255;
    const b = parseInt(hexColor.slice(5, 7), 16) / 255;
    
    // Calculate perceived brightness
    const brightness = Math.sqrt(0.299 * r * r + 0.587 * g * g + 0.114 * b * b);
    
    // Calculate saturation
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const saturation = max === 0 ? 0 : (max - min) / max;
    
    // Calculate hue
    let hue = 0;
    if (max !== min) {
        if (max === r) {
            hue = (g - b) / (max - min);
        } else if (max === g) {
            hue = 2 + (b - r) / (max - min);
        } else {
            hue = 4 + (r - g) / (max - min);
        }
        hue *= 60;
        if (hue < 0) hue += 360;
    }
    
    // Base pink is around 330-350 hue, adjust relative to that
    const baseHue = 340;
    const hueRotate = hue - baseHue;
    
    return {
        hue: hueRotate,
        saturate: 80 + saturation * 40,
        brightness: 80 + brightness * 40
    };
}

function applyFilters() {
    const categories = ['hair', 'clothes', 'shoes', 'accessories'];
    const layerMap = { hair: 'hair', clothes: 'dress', shoes: 'shoes', accessories: 'accessories' };
    
    categories.forEach(category => {
        const layer = elements.layers[layerMap[category]];
        const s = state[category];
        
        if (layer) {
            // Apply CSS filter for color tinting
            const filterString = `hue-rotate(${s.hue}deg) saturate(${s.saturate}%) brightness(${s.brightness}%)`;
            layer.style.filter = filterString;
        }
    });
}

function applyExpression() {
    const expr = EXPRESSIONS[state.expression];
    
    // Remove all expression classes
    Object.values(EXPRESSIONS).forEach(e => {
        elements.characterWrapper.classList.remove(e.class);
    });
    
    // Add current expression class
    if (expr && expr.class) {
        elements.characterWrapper.classList.add(expr.class);
    }
    
    // Special handling for certain expressions
    if (state.expression === 'wink') {
        // Add a quick tilt effect
        elements.characterWrapper.style.transform = 'rotate(-3deg)';
        setTimeout(() => {
            elements.characterWrapper.style.transform = '';
        }, 300);
    }
}

function createSparkles() {
    const sparkles = ['✨', '⭐', '💫', '🌟'];
    const container = elements.sparkleContainer;
    
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.left = `${20 + Math.random() * 60}%`;
            sparkle.style.top = `${20 + Math.random() * 60}%`;
            sparkle.style.animationDelay = `${Math.random() * 0.3}s`;
            container.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1500);
        }, i * 100);
    }
}

function createSaveParticles() {
    const particles = ['💖', '✨', '⭐', '🎀', '💕', '🌸'];
    const container = elements.particleContainer;
    const rect = elements.saveBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle particle-heart';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;
        
        // Random direction
        const angle = (Math.PI * 2 * i) / 20;
        const distance = 100 + Math.random() * 150;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 100;
        
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.animationDelay = `${Math.random() * 0.3}s`;
        
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    }
}

function setupSaveButton() {
    elements.saveBtn.addEventListener('click', () => {
        createSaveParticles();
        exportCharacter();
    });
}

function exportCharacter() {
    // Use html2canvas approach with canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 800;
    
    // Fill background
    const bgColors = { 
        pink: '#FFF8FB', 
        blue: '#F0F8FF', 
        purple: '#F8F0FF', 
        green: '#F0FFF8', 
        yellow: '#FFFBF0', 
        dark: '#2A1F3A' 
    };
    ctx.fillStyle = bgColors[state.background] || '#FFF8FB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw all layers
    const layers = [
        { src: 'assets/character_base.png', filter: '' },
        { src: `assets/${ASSETS.shoes[state.shoes.style].file}`, filter: getFilterString('shoes') },
        { src: `assets/${ASSETS.clothes[state.clothes.style].file}`, filter: getFilterString('clothes') },
        { src: `assets/${ASSETS.hair[state.hair.style].file}`, filter: getFilterString('hair') }
    ];
    
    if (state.accessories.style !== 'none') {
        layers.push({ 
            src: `assets/${ASSETS.accessories[state.accessories.style].file}`, 
            filter: getFilterString('accessories') 
        });
    }
    
    let loadedCount = 0;
    const images = [];
    
    layers.forEach((layer, index) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            images[index] = { img, filter: layer.filter };
            loadedCount++;
            if (loadedCount === layers.length) {
                // Draw all images
                images.forEach(item => {
                    if (item.filter) {
                        ctx.filter = item.filter;
                    } else {
                        ctx.filter = 'none';
                    }
                    ctx.drawImage(item.img, 100, 100, 600, 600);
                });
                
                // Add text
                ctx.filter = 'none';
                ctx.font = 'bold 40px "Segoe UI", sans-serif';
                ctx.fillStyle = '#FF69B4';
                ctx.textAlign = 'center';
                ctx.fillText('✨ 我的可爱形象 ✨', canvas.width / 2, 60);
                
                // Download
                const pngUrl = canvas.toDataURL('image/png');
                const downloadLink = document.createElement('a');
                downloadLink.href = pngUrl;
                downloadLink.download = `可爱形象-${Date.now()}.png`;
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
            }
        };
        img.src = layer.src;
    });
}

function getFilterString(category) {
    const s = state[category];
    return `hue-rotate(${s.hue}deg) saturate(${s.saturate}%) brightness(${s.brightness}%)`;
}

function setupResetButton() {
    elements.resetBtn.addEventListener('click', resetCharacter);
}

function resetCharacter() {
    // Reset state
    state.hair = { style: 'long', color: '#FFB6C1', hue: 0, saturate: 100, brightness: 100 };
    state.clothes = { style: 'cute', color: '#FF69B4', hue: 0, saturate: 100, brightness: 100 };
    state.shoes = { style: 'ballet', color: '#FF1493', hue: 0, saturate: 100, brightness: 100 };
    state.accessories = { style: 'bow', color: '#FFD700', hue: 0, saturate: 100, brightness: 100 };
    state.background = 'pink';
    state.expression = 'happy';
    
    // Reset UI
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
        if (item.dataset.key === 'long' && item.dataset.category === 'hair') item.classList.add('selected');
        if (item.dataset.key === 'cute' && item.dataset.category === 'clothes') item.classList.add('selected');
        if (item.dataset.key === 'ballet' && item.dataset.category === 'shoes') item.classList.add('selected');
        if (item.dataset.key === 'bow' && item.dataset.category === 'accessories') item.classList.add('selected');
    });
    
    document.querySelectorAll('.color-option').forEach(item => item.classList.remove('selected'));
    document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.expr-btn').forEach(b => b.classList.remove('active'));
    
    document.querySelector('[data-bg="pink"]').classList.add('active');
    document.querySelector('[data-expr="happy"]').classList.add('active');
    
    // Reset images
    elements.layers.hair.src = 'assets/hair_long.png';
    elements.layers.dress.src = 'assets/dress_cute.png';
    elements.layers.shoes.src = 'assets/shoes_ballet.png';
    elements.layers.accessories.src = 'assets/accessories_bow.png';
    elements.layers.accessories.style.opacity = '1';
    
    elements.characterContainer.style.background = BACKGROUNDS.pink.gradient;
    
    // Reset filters
    applyFilters();
    applyExpression();
    
    // Add bounce effect
    elements.characterWrapper.classList.add('bounce-effect');
    setTimeout(() => elements.characterWrapper.classList.remove('bounce-effect'), 500);
    
    createSparkles();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
