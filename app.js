/**
 * Kawaii Dress-Up Game
 * A cute anime character dress-up game with SVG graphics
 */

// ==================== GAME DATA ====================

const PRESET_COLORS = [
    '#FFB6C1', '#FF69B4', '#FF1493', '#FF6347', '#FFA500',
    '#FFD700', '#32CD32', '#00CED1', '#4169E1', '#9370DB',
    '#8B4513', '#2F4F4F', '#FF6B6B', '#4ECDC4', '#95E1D3',
    '#F38181', '#AA96DA', '#FCBAD3', '#FFFFD2', '#A8E6CF'
];

// Hair styles SVG definitions
const HAIR_STYLES = {
    long: {
        name: 'Long Hair',
        back: `<path d="M130 100 Q100 150 90 250 Q85 300 100 350 Q120 380 140 360 Q130 300 135 250 Q140 180 160 120 Z" fill="{color}" filter="url(#softShadow)"/>
               <path d="M270 100 Q300 150 310 250 Q315 300 300 350 Q280 380 260 360 Q270 300 265 250 Q260 180 240 120 Z" fill="{color}" filter="url(#softShadow)"/>
               <path d="M130 100 Q200 80 270 100 Q280 200 270 300 Q200 320 130 300 Q120 200 130 100 Z" fill="{color}"/>`,
        front: `<path d="M130 100 Q110 150 120 200 Q125 180 130 150 Q135 120 140 100 Z" fill="{color}"/>
                <path d="M270 100 Q290 150 280 200 Q275 180 270 150 Q265 120 260 100 Z" fill="{color}"/>
                <path d="M140 80 Q200 60 260 80 Q265 120 260 140 Q200 150 140 140 Q135 120 140 80 Z" fill="{color}"/>`
    },
    short: {
        name: 'Short Hair',
        back: `<path d="M135 100 Q120 160 125 200 Q130 190 135 160 Q140 120 145 100 Z" fill="{color}"/>
               <path d="M265 100 Q280 160 275 200 Q270 190 265 160 Q260 120 255 100 Z" fill="{color}"/>
               <path d="M140 90 Q200 70 260 90 Q270 140 260 160 Q200 170 140 160 Q130 140 140 90 Z" fill="{color}"/>`,
        front: `<path d="M140 85 Q200 65 260 85 Q265 110 260 125 Q200 135 140 125 Q135 110 140 85 Z" fill="{color}"/>
                <path d="M140 85 Q130 100 135 115 L145 105 Z" fill="{color}"/>
                <path d="M260 85 Q270 100 265 115 L255 105 Z" fill="{color}"/>`
    },
    ponytail: {
        name: 'Ponytail',
        back: `<path d="M200 90 Q240 80 260 120 Q280 180 275 280 Q270 340 250 380 Q230 400 220 370 Q240 320 245 260 Q250 180 240 130 Q230 100 200 90 Z" fill="{color}" filter="url(#softShadow)"/>
               <ellipse cx="250" cy="100" rx="30" ry="20" fill="{color}"/>`,
        front: `<path d="M140 85 Q200 65 260 85 Q265 120 260 140 Q200 150 140 140 Q135 120 140 85 Z" fill="{color}"/>
                <path d="M140 85 Q130 100 135 120 L145 110 Z" fill="{color}"/>
                <path d="M260 85 Q265 100 260 110 L255 100 Z" fill="{color}"/>`
    },
    twintails: {
        name: 'Twin Tails',
        back: `<path d="M120 110 Q80 140 70 220 Q65 300 80 360 Q100 390 120 360 Q110 300 115 220 Q120 160 130 120 Z" fill="{color}" filter="url(#softShadow)"/>
               <path d="M280 110 Q320 140 330 220 Q335 300 320 360 Q300 390 280 360 Q290 300 285 220 Q280 160 270 120 Z" fill="{color}" filter="url(#softShadow)"/>
               <ellipse cx="125" cy="110" rx="25" ry="18" fill="{color}"/>
               <ellipse cx="275" cy="110" rx="25" ry="18" fill="{color}"/>`,
        front: `<path d="M140 85 Q200 65 260 85 Q265 120 260 140 Q200 150 140 140 Q135 120 140 85 Z" fill="{color}"/>
                <path d="M140 85 Q135 100 138 115 L145 105 Z" fill="{color}"/>
                <path d="M260 85 Q265 100 262 115 L255 105 Z" fill="{color}"/>`
    },
    bob: {
        name: 'Bob Cut',
        back: `<path d="M130 100 Q110 180 120 240 Q125 230 130 180 Q135 130 140 100 Z" fill="{color}"/>
               <path d="M270 100 Q290 180 280 240 Q275 230 270 180 Q265 130 260 100 Z" fill="{color}"/>
               <path d="M140 90 Q200 70 260 90 Q285 160 270 220 Q200 240 130 220 Q115 160 140 90 Z" fill="{color}"/>`,
        front: `<path d="M145 85 Q200 65 255 85 Q265 130 255 160 Q200 170 145 160 Q135 130 145 85 Z" fill="{color}"/>
                <path d="M145 85 Q140 100 142 120 L150 110 Z" fill="{color}"/>
                <path d="M255 85 Q260 100 258 120 L250 110 Z" fill="{color}"/>`
    },
    curly: {
        name: 'Curly Hair',
        back: `<circle cx="110" cy="180" r="25" fill="{color}" filter="url(#softShadow)"/>
               <circle cx="100" cy="230" r="22" fill="{color}" filter="url(#softShadow)"/>
               <circle cx="115" cy="280" r="20" fill="{color}" filter="url(#softShadow)"/>
               <circle cx="290" cy="180" r="25" fill="{color}" filter="url(#softShadow)"/>
               <circle cx="300" cy="230" r="22" fill="{color}" filter="url(#softShadow)"/>
               <circle cx="285" cy="280" r="20" fill="{color}" filter="url(#softShadow)"/>
               <ellipse cx="200" cy="120" rx="80" ry="50" fill="{color}"/>`,
        front: `<circle cx="135" cy="140" r="18" fill="{color}"/>
                <circle cx="265" cy="140" r="18" fill="{color}"/>
                <path d="M140 85 Q200 60 260 85 Q270 120 260 145 Q200 155 140 145 Q130 120 140 85 Z" fill="{color}"/>`
    }
};

// Clothes SVG definitions
const CLOTHES_STYLES = {
    dress1: {
        name: 'Cute Dress',
        svg: `<path d="M160 200 L140 280 Q135 320 150 350 L250 350 Q265 320 260 280 L240 200 Q200 210 160 200 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M160 200 L170 220 L200 230 L230 220 L240 200 Q200 210 160 200 Z" fill="{color}" opacity="0.8"/>
              <circle cx="200" cy="250" r="8" fill="white" opacity="0.5"/>
              <circle cx="185" cy="270" r="5" fill="white" opacity="0.5"/>
              <circle cx="215" cy="270" r="5" fill="white" opacity="0.5"/>`
    },
    dress2: {
        name: 'Frilly Dress',
        svg: `<path d="M155 200 L135 290 Q130 330 145 360 L255 360 Q270 330 265 290 L245 200 Q200 215 155 200 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M135 290 Q200 310 265 290 L270 305 Q200 325 130 305 Z" fill="{color}" opacity="0.7"/>
              <path d="M140 320 Q200 340 260 320 L265 335 Q200 355 135 335 Z" fill="{color}" opacity="0.7"/>
              <ellipse cx="200" cy="240" rx="15" ry="10" fill="white" opacity="0.4"/>`
    },
    shirt: {
        name: 'T-Shirt & Skirt',
        svg: `<path d="M165 200 L155 260 Q200 270 245 260 L235 200 Q200 210 165 200 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M155 260 L150 350 L250 350 L245 260 Q200 270 155 260 Z" fill="{color}" opacity="0.8"/>
              <circle cx="200" cy="230" r="10" fill="white" opacity="0.4"/>`
    },
    school: {
        name: 'School Uniform',
        svg: `<path d="M160 200 L145 290 Q200 300 255 290 L240 200 Q200 210 160 200 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M160 200 L200 240 L240 200 L230 195 L200 225 L170 195 Z" fill="white" opacity="0.9"/>
              <rect x="195" y="240" width="10" height="50" fill="white" opacity="0.9"/>
              <circle cx="200" cy="235" r="6" fill="#FFD700"/>`
    },
    sweater: {
        name: 'Cozy Sweater',
        svg: `<path d="M155 195 L140 280 Q200 295 260 280 L245 195 Q200 205 155 195 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M140 280 L135 340 L265 340 L260 280 Q200 295 140 280 Z" fill="{color}" opacity="0.85"/>
              <path d="M160 220 Q200 230 240 220" fill="none" stroke="white" stroke-width="3" opacity="0.5"/>
              <path d="M155 240 Q200 250 245 240" fill="none" stroke="white" stroke-width="3" opacity="0.5"/>`
    },
    overalls: {
        name: 'Overalls',
        svg: `<path d="M165 200 L160 260 L240 260 L235 200 Q200 210 165 200 Z" fill="white" filter="url(#softShadow)"/>
              <path d="M160 260 L155 350 L245 350 L240 260 Q200 270 160 260 Z" fill="{color}"/>
              <rect x="170" y="200" width="8" height="60" fill="{color}"/>
              <rect x="222" y="200" width="8" height="60" fill="{color}"/>
              <circle cx="174" cy="200" r="5" fill="#FFD700"/>
              <circle cx="226" cy="200" r="5" fill="#FFD700"/>`
    }
};

// Shoes SVG definitions
const SHOES_STYLES = {
    flats: {
        name: 'Ballet Flats',
        svg: `<ellipse cx="180" cy="375" rx="15" ry="8" fill="{color}" filter="url(#softShadow)"/>
              <ellipse cx="220" cy="375" rx="15" ry="8" fill="{color}" filter="url(#softShadow)"/>
              <ellipse cx="180" cy="372" rx="8" ry="4" fill="white" opacity="0.5"/>
              <ellipse cx="220" cy="372" rx="8" ry="4" fill="white" opacity="0.5"/>`
    },
    boots: {
        name: 'Cute Boots',
        svg: `<path d="M168 360 L168 380 Q180 385 192 380 L192 360 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M208 360 L208 380 Q220 385 232 380 L232 360 Z" fill="{color}" filter="url(#softShadow)"/>
              <rect x="170" y="370" width="20" height="5" fill="white" opacity="0.5"/>
              <rect x="210" y="370" width="20" height="5" fill="white" opacity="0.5"/>
              <circle cx="180" cy="378" r="3" fill="white"/>
              <circle cx="220" cy="378" r="3" fill="white"/>`
    },
    sneakers: {
        name: 'Sneakers',
        svg: `<path d="M168 370 L168 378 Q180 382 195 378 L192 368 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M208 370 L208 378 Q220 382 235 378 L232 368 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M172 372 L190 372" fill="none" stroke="white" stroke-width="2"/>
              <path d="M212 372 L230 372" fill="none" stroke="white" stroke-width="2"/>
              <circle cx="185" cy="375" r="4" fill="white"/>
              <circle cx="225" cy="375" r="4" fill="white"/>`
    },
    maryjanes: {
        name: 'Mary Janes',
        svg: `<ellipse cx="180" cy="375" rx="14" ry="7" fill="{color}" filter="url(#softShadow)"/>
              <ellipse cx="220" cy="375" rx="14" ry="7" fill="{color}" filter="url(#softShadow)"/>
              <path d="M172 372 Q180 368 188 372" fill="none" stroke="white" stroke-width="2"/>
              <path d="M212 372 Q220 368 228 372" fill="none" stroke="white" stroke-width="2"/>
              <rect x="178" y="368" width="4" height="8" fill="white"/>
              <rect x="218" y="368" width="4" height="8" fill="white"/>`
    },
    heels: {
        name: 'Little Heels',
        svg: `<path d="M170 372 L170 380 Q180 383 190 378 L188 370 Z" fill="{color}" filter="url(#softShadow)"/>
              <path d="M210 372 L210 380 Q220 383 230 378 L228 370 Z" fill="{color}" filter="url(#softShadow)"/>
              <ellipse cx="180" cy="375" rx="10" ry="5" fill="{color}" opacity="0.8"/>
              <ellipse cx="220" cy="375" rx="10" ry="5" fill="{color}" opacity="0.8"/>`
    }
};

// Accessories SVG definitions
const ACCESSORIES_STYLES = {
    bow: {
        name: 'Hair Bow',
        svg: `<g transform="translate(200, 70)">
                <ellipse cx="-15" cy="0" rx="15" ry="10" fill="{color}" transform="rotate(-20)"/>
                <ellipse cx="15" cy="0" rx="15" ry="10" fill="{color}" transform="rotate(20)"/>
                <circle cx="0" cy="0" r="6" fill="{color}"/>
              </g>`
    },
    headband: {
        name: 'Headband',
        svg: `<path d="M140 85 Q200 55 260 85 L258 95 Q200 65 142 95 Z" fill="{color}" filter="url(#softShadow)"/>
              <circle cx="140" cy="90" r="8" fill="{color}"/>
              <circle cx="260" cy="90" r="8" fill="{color}"/>`
    },
    glasses: {
        name: 'Cute Glasses',
        svg: `<g transform="translate(0, 5)">
                <circle cx="170" cy="125" r="22" fill="none" stroke="{color}" stroke-width="3"/>
                <circle cx="230" cy="125" r="22" fill="none" stroke="{color}" stroke-width="3"/>
                <line x1="192" y1="125" x2="208" y2="125" stroke="{color}" stroke-width="3"/>
                <line x1="148" y1="120" x2="135" y2="115" stroke="{color}" stroke-width="2"/>
                <line x1="252" y1="120" x2="265" y2="115" stroke="{color}" stroke-width="2"/>
              </g>`
    },
    necklace: {
        name: 'Necklace',
        svg: `<path d="M185 200 Q200 220 215 200" fill="none" stroke="{color}" stroke-width="3"/>
              <circle cx="200" cy="212" r="5" fill="{color}"/>`
    },
    earrings: {
        name: 'Earrings',
        svg: `<circle cx="130" cy="145" r="5" fill="{color}"/>
              <circle cx="130" cy="155" r="3" fill="{color}" opacity="0.7"/>
              <circle cx="270" cy="145" r="5" fill="{color}"/>
              <circle cx="270" cy="155" r="3" fill="{color}" opacity="0.7"/>`
    },
    crown: {
        name: 'Mini Crown',
        svg: `<g transform="translate(200, 65)">
                <path d="M-20 10 L-15 -10 L-5 5 L0 -15 L5 5 L15 -10 L20 10 Z" fill="{color}" filter="url(#softShadow)"/>
                <circle cx="-15" cy="-10" r="3" fill="#FFD700"/>
                <circle cx="0" cy="-15" r="3" fill="#FFD700"/>
                <circle cx="15" cy="-10" r="3" fill="#FFD700"/>
              </g>`
    }
};

// ==================== GAME STATE ====================

const state = {
    hair: { style: 'long', color: '#FFB6C1' },
    clothes: { style: 'dress1', color: '#FF69B4' },
    shoes: { style: 'flats', color: '#FF1493' },
    accessories: { style: 'bow', color: '#FFD700' }
};

// ==================== DOM ELEMENTS ====================

const elements = {
    backHair: document.getElementById('back-hair-group'),
    frontHair: document.getElementById('front-hair-group'),
    clothes: document.getElementById('clothes-group'),
    shoes: document.getElementById('shoes-group'),
    accessories: document.getElementById('accessories-group'),
    tabs: document.querySelectorAll('.tab-btn'),
    panels: document.querySelectorAll('.category-panel'),
    saveBtn: document.getElementById('save-btn'),
    resetBtn: document.getElementById('reset-btn'),
    canvas: document.getElementById('export-canvas')
};

// ==================== INITIALIZATION ====================

function init() {
    createColorGrids();
    createOptionGrids();
    setupTabs();
    setupSaveButton();
    setupResetButton();
    renderCharacter();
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
        
        // Custom color picker
        const customPicker = document.getElementById(`${category}-custom-color`);
        customPicker.addEventListener('input', (e) => selectColor(category, e.target.value));
    });
}

function createOptionGrids() {
    // Hair options
    const hairContainer = document.getElementById('hair-options');
    Object.entries(HAIR_STYLES).forEach(([key, style]) => {
        const item = createOptionItem(key, style.name, 'hair');
        hairContainer.appendChild(item);
    });
    
    // Clothes options
    const clothesContainer = document.getElementById('clothes-options');
    Object.entries(CLOTHES_STYLES).forEach(([key, style]) => {
        const item = createOptionItem(key, style.name, 'clothes');
        clothesContainer.appendChild(item);
    });
    
    // Shoes options
    const shoesContainer = document.getElementById('shoes-options');
    Object.entries(SHOES_STYLES).forEach(([key, style]) => {
        const item = createOptionItem(key, style.name, 'shoes');
        shoesContainer.appendChild(item);
    });
    
    // Accessories options
    const accessoriesContainer = document.getElementById('accessories-options');
    Object.entries(ACCESSORIES_STYLES).forEach(([key, style]) => {
        const item = createOptionItem(key, style.name, 'accessories');
        accessoriesContainer.appendChild(item);
    });
}

function createOptionItem(key, name, category) {
    const div = document.createElement('div');
    div.className = 'option-item';
    div.dataset.key = key;
    div.dataset.category = category;
    
    // Create mini preview SVG
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    
    let previewShape;
    switch(category) {
        case 'hair':
            previewShape = `<path d="M30 40 Q50 20 70 40 Q75 60 70 80 L30 80 Q25 60 30 40 Z" fill="#FFB6C1"/>`;
            break;
        case 'clothes':
            previewShape = `<path d="M35 35 L30 70 L70 70 L65 35 Q50 40 35 35 Z" fill="#FF69B4"/>`;
            break;
        case 'shoes':
            previewShape = `<ellipse cx="35" cy="75" rx="12" ry="6" fill="#FF1493"/><ellipse cx="65" cy="75" rx="12" ry="6" fill="#FF1493"/>`;
            break;
        case 'accessories':
            previewShape = `<circle cx="50" cy="50" r="20" fill="#FFD700"/><circle cx="50" cy="50" r="10" fill="#FFA500"/>`;
            break;
    }
    
    svg.innerHTML = previewShape;
    div.appendChild(svg);
    
    const label = document.createElement('span');
    label.className = 'option-label';
    label.textContent = name;
    div.appendChild(label);
    
    div.addEventListener('click', () => selectStyle(category, key, div));
    
    return div;
}

// ==================== EVENT HANDLERS ====================

function setupTabs() {
    elements.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            
            // Update tab buttons
            elements.tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update panels
            elements.panels.forEach(p => p.classList.remove('active'));
            document.getElementById(`${category}-tab`).classList.add('active');
        });
    });
}

function selectStyle(category, key, element) {
    state[category].style = key;
    
    // Update UI
    const container = document.getElementById(`${category}-options`);
    container.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
    });
    element.classList.add('selected');
    
    // Animate and render
    animateCharacter();
    renderCharacter();
}

function selectColor(category, color, element) {
    state[category].color = color;
    
    // Update UI
    if (element) {
        const container = document.getElementById(`${category}-colors`);
        container.querySelectorAll('.color-option').forEach(item => {
            item.classList.remove('selected');
        });
        element.classList.add('selected');
    }
    
    renderCharacter();
}

function animateCharacter() {
    const svg = document.getElementById('character-svg');
    svg.classList.add('outfit-change');
    setTimeout(() => svg.classList.remove('outfit-change'), 500);
}

// ==================== RENDERING ====================

function renderCharacter() {
    // Render hair
    const hairStyle = HAIR_STYLES[state.hair.style];
    elements.backHair.innerHTML = hairStyle.back.replace(/{color}/g, state.hair.color);
    elements.frontHair.innerHTML = hairStyle.front.replace(/{color}/g, state.hair.color);
    
    // Render clothes
    const clothesStyle = CLOTHES_STYLES[state.clothes.style];
    elements.clothes.innerHTML = clothesStyle.svg.replace(/{color}/g, state.clothes.color);
    
    // Render shoes
    const shoesStyle = SHOES_STYLES[state.shoes.style];
    elements.shoes.innerHTML = shoesStyle.svg.replace(/{color}/g, state.shoes.color);
    
    // Render accessories
    const accessoriesStyle = ACCESSORIES_STYLES[state.accessories.style];
    elements.accessories.innerHTML = accessoriesStyle.svg.replace(/{color}/g, state.accessories.color);
}

// ==================== SAVE/EXPORT ====================

function setupSaveButton() {
    elements.saveBtn.addEventListener('click', exportCharacter);
}

function exportCharacter() {
    const svg = document.getElementById('character-svg');
    const canvas = elements.canvas;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 1000;
    
    // Create a blob from the SVG
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    // Create image and draw to canvas
    const img = new Image();
    img.onload = function() {
        // Fill background
        ctx.fillStyle = '#FFF8FB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw SVG
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Add watermark
        ctx.font = 'bold 30px Arial';
        ctx.fillStyle = '#FF69B4';
        ctx.textAlign = 'center';
        ctx.fillText('✨ My Kawaii Character ✨', canvas.width / 2, 50);
        
        // Export
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `kawaii-character-${Date.now()}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        
        URL.revokeObjectURL(url);
    };
    img.src = url;
}

// ==================== RESET ====================

function setupResetButton() {
    elements.resetBtn.addEventListener('click', resetCharacter);
}

function resetCharacter() {
    state.hair = { style: 'long', color: '#FFB6C1' };
    state.clothes = { style: 'dress1', color: '#FF69B4' };
    state.shoes = { style: 'flats', color: '#FF1493' };
    state.accessories = { style: 'bow', color: '#FFD700' };
    
    // Reset UI selections
    document.querySelectorAll('.option-item').forEach(item => item.classList.remove('selected'));
    document.querySelectorAll('.color-option').forEach(item => item.classList.remove('selected'));
    
    // Reset custom color pickers
    document.getElementById('hair-custom-color').value = '#FFB6C1';
    document.getElementById('clothes-custom-color').value = '#FF69B4';
    document.getElementById('shoes-custom-color').value = '#FF1493';
    document.getElementById('accessories-custom-color').value = '#FFD700';
    
    animateCharacter();
    renderCharacter();
}

// ==================== START ====================

document.addEventListener('DOMContentLoaded', init);
