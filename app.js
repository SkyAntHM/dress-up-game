/**
 * 可爱换装小游戏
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
    happy: { name: '开心', mouth: 'M190 160 Q200 172 210 160', eyebrowLeft: 'M155 92 Q170 87 185 92', eyebrowRight: 'M215 92 Q230 87 245 92' },
    smile: { name: '微笑', mouth: 'M192 162 Q200 168 208 162', eyebrowLeft: 'M155 95 Q170 92 185 95', eyebrowRight: 'M215 95 Q230 92 245 95' },
    wink: { name: '眨眼', mouth: 'M190 160 Q200 168 210 160', eyebrowLeft: 'M155 92 Q170 87 185 92', eyebrowRight: 'M215 88 Q230 85 245 88' },
    surprised: { name: '惊讶', mouth: 'M195 158 Q200 170 205 158 Q205 150 200 150 Q195 150 195 158', eyebrowLeft: 'M152 88 Q170 82 188 88', eyebrowRight: 'M212 88 Q230 82 248 88' },
    love: { name: '喜欢', mouth: 'M190 162 Q200 170 210 162', eyebrowLeft: 'M155 90 Q170 85 185 90', eyebrowRight: 'M215 90 Q230 85 245 90' },
    sleepy: { name: '困倦', mouth: 'M192 165 Q200 162 208 165', eyebrowLeft: 'M155 98 Q170 100 185 98', eyebrowRight: 'M215 98 Q230 100 245 98' }
};

const HAIR_STYLES = {
    long: {
        name: '长发',
        back: `<path d="M130 100 Q90 150 85 250 Q80 320 95 380 Q115 410 135 380 Q125 320 130 250 Q135 160 150 110 Z" fill="{color}" filter="url(#softShadow)"/><path d="M270 100 Q310 150 315 250 Q320 320 305 380 Q285 410 265 380 Q275 320 270 250 Q265 160 250 110 Z" fill="{color}" filter="url(#softShadow)"/><path d="M130 100 Q200 70 270 100 Q280 180 270 280 Q200 300 130 280 Q120 180 130 100 Z" fill="{color}"/>`,
        front: `<path d="M130 100 Q110 140 120 170 Q125 150 135 120 Q140 90 145 70 Z" fill="{color}"/><path d="M270 100 Q290 140 280 170 Q275 150 265 120 Q260 90 255 70 Z" fill="{color}"/><path d="M140 70 Q200 50 260 70 Q270 100 260 115 Q200 125 140 115 Q130 100 140 70 Z" fill="{color}"/>`
    },
    short: {
        name: '短发',
        back: `<path d="M135 100 Q120 150 125 180 Q130 170 140 130 Q145 100 150 80 Z" fill="{color}"/><path d="M265 100 Q280 150 275 180 Q270 170 260 130 Q255 100 250 80 Z" fill="{color}"/><path d="M140 80 Q200 60 260 80 Q275 130 260 150 Q200 160 140 150 Q125 130 140 80 Z" fill="{color}"/>`,
        front: `<path d="M140 75 Q200 55 260 75 Q270 100 260 115 Q200 125 140 115 Q130 100 140 75 Z" fill="{color}"/><path d="M140 75 Q135 90 140 105 L148 95 Z" fill="{color}"/><path d="M260 75 Q265 90 260 105 L252 95 Z" fill="{color}"/>`
    },
    ponytail: {
        name: '马尾',
        back: `<path d="M200 90 Q250 70 270 110 Q295 180 290 300 Q285 370 265 420 Q245 450 235 410 Q255 350 260 280 Q265 180 250 120 Q235 90 200 90 Z" fill="{color}" filter="url(#softShadow)"/><ellipse cx="260" cy="95" rx="35" ry="25" fill="{color}"/>`,
        front: `<path d="M140 75 Q200 55 260 75 Q270 110 260 130 Q200 140 140 130 Q130 110 140 75 Z" fill="{color}"/><path d="M140 75 Q135 90 142 110 L150 100 Z" fill="{color}"/><path d="M260 75 Q265 90 258 100 L252 90 Z" fill="{color}"/>`
    },
    twintails: {
        name: '双马尾',
        back: `<path d="M120 110 Q75 140 65 230 Q60 320 80 390 Q105 430 130 390 Q115 320 120 230 Q125 160 140 110 Z" fill="{color}" filter="url(#softShadow)"/><path d="M280 110 Q325 140 335 230 Q340 320 320 390 Q295 430 270 390 Q285 320 280 230 Q275 160 260 110 Z" fill="{color}" filter="url(#softShadow)"/><ellipse cx="125" cy="110" rx="30" ry="22" fill="{color}"/><ellipse cx="275" cy="110" rx="30" ry="22" fill="{color}"/>`,
        front: `<path d="M140 75 Q200 55 260 75 Q270 110 260 130 Q200 140 140 130 Q130 110 140 75 Z" fill="{color}"/><path d="M140 75 Q138 90 142 105 L150 95 Z" fill="{color}"/><path d="M260 75 Q262 90 258 105 L250 95 Z" fill="{color}"/>`
    },
    bob: {
        name: '波波头',
        back: `<path d="M130 100 Q110 170 120 220 Q125 210 135 160 Q140 120 145 90 Z" fill="{color}"/><path d="M270 100 Q290 170 280 220 Q275 210 265 160 Q260 120 255 90 Z" fill="{color}"/><path d="M140 80 Q200 60 260 80 Q290 150 270 200 Q200 220 130 200 Q110 150 140 80 Z" fill="{color}"/>`,
        front: `<path d="M145 75 Q200 55 255 75 Q270 120 255 150 Q200 160 145 150 Q130 120 145 75 Z" fill="{color}"/><path d="M145 75 Q142 90 145 110 L155 100 Z" fill="{color}"/><path d="M255 75 Q258 90 255 110 L245 100 Z" fill="{color}"/>`
    },
    curly: {
        name: '卷发',
        back: `<circle cx="105" cy="170" r="30" fill="{color}" filter="url(#softShadow)"/><circle cx="95" cy="230" r="26" fill="{color}" filter="url(#softShadow)"/><circle cx="110" cy="290" r="24" fill="{color}" filter="url(#softShadow)"/><circle cx="295" cy="170" r="30" fill="{color}" filter="url(#softShadow)"/><circle cx="305" cy="230" r="26" fill="{color}" filter="url(#softShadow)"/><circle cx="290" cy="290" r="24" fill="{color}" filter="url(#softShadow)"/><ellipse cx="200" cy="115" rx="90" ry="55" fill="{color}"/>`,
        front: `<circle cx="140" cy="145" r="22" fill="{color}"/><circle cx="260" cy="145" r="22" fill="{color}"/><path d="M140 75 Q200 50 260 75 Q275 115 260 140 Q200 150 140 140 Q125 115 140 75 Z" fill="{color}"/>`
    }
};

const CLOTHES_STYLES = {
    dress1: { name: '可爱连衣裙', svg: `<path d="M160 200 L140 280 Q135 320 150 350 L250 350 Q265 320 260 280 L240 200 Q200 210 160 200 Z" fill="{color}" filter="url(#softShadow)"/><path d="M160 200 L170 220 L200 230 L230 220 L240 200 Q200 210 160 200 Z" fill="{color}" opacity="0.8"/><circle cx="200" cy="250" r="8" fill="white" opacity="0.5"/><circle cx="185" cy="270" r="5" fill="white" opacity="0.5"/><circle cx="215" cy="270" r="5" fill="white" opacity="0.5"/>` },
    dress2: { name: '蓬蓬裙', svg: `<path d="M155 200 L135 290 Q130 330 145 360 L255 360 Q270 330 265 290 L245 200 Q200 215 155 200 Z" fill="{color}" filter="url(#softShadow)"/><path d="M135 290 Q200 310 265 290 L270 305 Q200 325 130 305 Z" fill="{color}" opacity="0.7"/><path d="M140 320 Q200 340 260 320 L265 335 Q200 355 135 335 Z" fill="{color}" opacity="0.7"/><ellipse cx="200" cy="240" rx="15" ry="10" fill="white" opacity="0.4"/>` },
    shirt: { name: 'T恤短裙', svg: `<path d="M165 200 L155 260 Q200 270 245 260 L235 200 Q200 210 165 200 Z" fill="{color}" filter="url(#softShadow)"/><path d="M155 260 L150 350 L250 350 L245 260 Q200 270 155 260 Z" fill="{color}" opacity="0.8"/><circle cx="200" cy="230" r="10" fill="white" opacity="0.4"/>` },
    school: { name: '校服', svg: `<path d="M160 200 L145 290 Q200 300 255 290 L240 200 Q200 210 160 200 Z" fill="{color}" filter="url(#softShadow)"/><path d="M160 200 L200 240 L240 200 L230 195 L200 225 L170 195 Z" fill="white" opacity="0.9"/><rect x="195" y="240" width="10" height="50" fill="white" opacity="0.9"/><circle cx="200" cy="235" r="6" fill="#FFD700"/>` },
    sweater: { name: '温暖毛衣', svg: `<path d="M155 195 L140 280 Q200 295 260 280 L245 195 Q200 205 155 195 Z" fill="{color}" filter="url(#softShadow)"/><path d="M140 280 L135 340 L265 340 L260 280 Q200 295 140 280 Z" fill="{color}" opacity="0.85"/><path d="M160 220 Q200 230 240 220" fill="none" stroke="white" stroke-width="3" opacity="0.5"/><path d="M155 240 Q200 250 245 240" fill="none" stroke="white" stroke-width="3" opacity="0.5"/>` },
    overalls: { name: '背带裤', svg: `<path d="M165 200 L160 260 L240 260 L235 200 Q200 210 165 200 Z" fill="white" filter="url(#softShadow)"/><path d="M160 260 L155 350 L245 350 L240 260 Q200 270 160 260 Z" fill="{color}"/><rect x="170" y="200" width="8" height="60" fill="{color}"/><rect x="222" y="200" width="8" height="60" fill="{color}"/><circle cx="174" cy="200" r="5" fill="#FFD700"/><circle cx="226" cy="200" r="5" fill="#FFD700"/>` }
};

const SHOES_STYLES = {
    flats: { name: '芭蕾鞋', svg: `<ellipse cx="180" cy="375" rx="15" ry="8" fill="{color}" filter="url(#softShadow)"/><ellipse cx="220" cy="375" rx="15" ry="8" fill="{color}" filter="url(#softShadow)"/><ellipse cx="180" cy="372" rx="8" ry="4" fill="white" opacity="0.5"/><ellipse cx="220" cy="372" rx="8" ry="4" fill="white" opacity="0.5"/>` },
    boots: { name: '短靴', svg: `<path d="M168 360 L168 380 Q180 385 192 380 L192 360 Z" fill="{color}" filter="url(#softShadow)"/><path d="M208 360 L208 380 Q220 385 232 380 L232 360 Z" fill="{color}" filter="url(#softShadow)"/><rect x="170" y="370" width="20" height="5" fill="white" opacity="0.5"/><rect x="210" y="370" width="20" height="5" fill="white" opacity="0.5"/><circle cx="180" cy="378" r="3" fill="white"/><circle cx="220" cy="378" r="3" fill="white"/>` },
    sneakers: { name: '运动鞋', svg: `<path d="M168 370 L168 378 Q180 382 195 378 L192 368 Z" fill="{color}" filter="url(#softShadow)"/><path d="M208 370 L208 378 Q220 382 235 378 L232 368 Z" fill="{color}" filter="url(#softShadow)"/><path d="M172 372 L190 372" fill="none" stroke="white" stroke-width="2"/><path d="M212 372 L230 372" fill="none" stroke="white" stroke-width="2"/><circle cx="185" cy="375" r="4" fill="white"/><circle cx="225" cy="375" r="4" fill="white"/>` },
    maryjanes: { name: '玛丽珍鞋', svg: `<ellipse cx="180" cy="375" rx="14" ry="7" fill="{color}" filter="url(#softShadow)"/><ellipse cx="220" cy="375" rx="14" ry="7" fill="{color}" filter="url(#softShadow)"/><path d="M172 372 Q180 368 188 372" fill="none" stroke="white" stroke-width="2"/><path d="M212 372 Q220 368 228 372" fill="none" stroke="white" stroke-width="2"/><rect x="178" y="368" width="4" height="8" fill="white"/><rect x="218" y="368" width="4" height="8" fill="white"/>` },
    heels: { name: '小高跟', svg: `<path d="M170 372 L170 380 Q180 383 190 378 L188 370 Z" fill="{color}" filter="url(#softShadow)"/><path d="M210 372 L210 380 Q220 383 230 378 L228 370 Z" fill="{color}" filter="url(#softShadow)"/><ellipse cx="180" cy="375" rx="10" ry="5" fill="{color}" opacity="0.8"/><ellipse cx="220" cy="375" rx="10" ry="5" fill="{color}" opacity="0.8"/>` }
};

const ACCESSORIES_STYLES = {
    bow: { name: '蝴蝶结', svg: `<g transform="translate(200, 70)"><ellipse cx="-15" cy="0" rx="15" ry="10" fill="{color}" transform="rotate(-20)"/><ellipse cx="15" cy="0" rx="15" ry="10" fill="{color}" transform="rotate(20)"/><circle cx="0" cy="0" r="6" fill="{color}"/></g>` },
    headband: { name: '发带', svg: `<path d="M140 85 Q200 55 260 85 L258 95 Q200 65 142 95 Z" fill="{color}" filter="url(#softShadow)"/><circle cx="140" cy="90" r="8" fill="{color}"/><circle cx="260" cy="90" r="8" fill="{color}"/>` },
    glasses: { name: '眼镜', svg: `<g transform="translate(0, 5)"><circle cx="170" cy="125" r="22" fill="none" stroke="{color}" stroke-width="3"/><circle cx="230" cy="125" r="22" fill="none" stroke="{color}" stroke-width="3"/><line x1="192" y1="125" x2="208" y2="125" stroke="{color}" stroke-width="3"/><line x1="148" y1="120" x2="135" y2="115" stroke="{color}" stroke-width="2"/><line x1="252" y1="120" x2="265" y2="115" stroke="{color}" stroke-width="2"/></g>` },
    necklace: { name: '项链', svg: `<path d="M185 200 Q200 220 215 200" fill="none" stroke="{color}" stroke-width="3"/><circle cx="200" cy="212" r="5" fill="{color}"/>` },
    earrings: { name: '耳环', svg: `<circle cx="130" cy="145" r="5" fill="{color}"/><circle cx="130" cy="155" r="3" fill="{color}" opacity="0.7"/><circle cx="270" cy="145" r="5" fill="{color}"/><circle cx="270" cy="155" r="3" fill="{color}" opacity="0.7"/>` },
    crown: { name: '小皇冠', svg: `<g transform="translate(200, 65)"><path d="M-20 10 L-15 -10 L-5 5 L0 -15 L5 5 L15 -10 L20 10 Z" fill="{color}" filter="url(#softShadow)"/><circle cx="-15" cy="-10" r="3" fill="#FFD700"/><circle cx="0" cy="-15" r="3" fill="#FFD700"/><circle cx="15" cy="-10" r="3" fill="#FFD700"/></g>` }
};

const state = {
    hair: { style: 'long', color: '#FFB6C1' },
    clothes: { style: 'dress1', color: '#FF69B4' },
    shoes: { style: 'flats', color: '#FF1493' },
    accessories: { style: 'bow', color: '#FFD700' },
    background: 'pink',
    expression: 'happy'
};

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
    canvas: document.getElementById('export-canvas'),
    characterContainer: document.getElementById('character-container'),
    mouth: document.getElementById('mouth')
};

function init() {
    createColorGrids();
    createOptionGrids();
    setupTabs();
    setupSaveButton();
    setupResetButton();
    setupBackgroundSwitcher();
    setupExpressionSwitcher();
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
        const customPicker = document.getElementById(`${category}-custom-color`);
        customPicker.addEventListener('input', (e) => selectColor(category, e.target.value));
    });
}

function createOptionGrids() {
    const hairContainer = document.getElementById('hair-options');
    Object.entries(HAIR_STYLES).forEach(([key, style]) => {
        hairContainer.appendChild(createOptionItem(key, style.name, 'hair'));
    });
    const clothesContainer = document.getElementById('clothes-options');
    Object.entries(CLOTHES_STYLES).forEach(([key, style]) => {
        clothesContainer.appendChild(createOptionItem(key, style.name, 'clothes'));
    });
    const shoesContainer = document.getElementById('shoes-options');
    Object.entries(SHOES_STYLES).forEach(([key, style]) => {
        shoesContainer.appendChild(createOptionItem(key, style.name, 'shoes'));
    });
    const accessoriesContainer = document.getElementById('accessories-options');
    Object.entries(ACCESSORIES_STYLES).forEach(([key, style]) => {
        accessoriesContainer.appendChild(createOptionItem(key, style.name, 'accessories'));
    });
}

function createOptionItem(key, name, category) {
    const div = document.createElement('div');
    div.className = 'option-item';
    div.dataset.key = key;
    div.dataset.category = category;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    let previewShape;
    switch(category) {
        case 'hair': previewShape = `<path d="M30 40 Q50 20 70 40 Q75 60 70 80 L30 80 Q25 60 30 40 Z" fill="#FFB6C1"/>`; break;
        case 'clothes': previewShape = `<path d="M35 35 L30 70 L70 70 L65 35 Q50 40 35 35 Z" fill="#FF69B4"/>`; break;
        case 'shoes': previewShape = `<ellipse cx="35" cy="75" rx="12" ry="6" fill="#FF1493"/><ellipse cx="65" cy="75" rx="12" ry="6" fill="#FF1493"/>`; break;
        case 'accessories': previewShape = `<circle cx="50" cy="50" r="20" fill="#FFD700"/><circle cx="50" cy="50" r="10" fill="#FFA500"/>`; break;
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
            renderExpression();
        });
    });
}

function selectStyle(category, key, element) {
    state[category].style = key;
    const container = document.getElementById(`${category}-options`);
    container.querySelectorAll('.option-item').forEach(item => item.classList.remove('selected'));
    element.classList.add('selected');
    animateCharacter();
    renderCharacter();
}

function selectColor(category, color, element) {
    state[category].color = color;
    if (element) {
        const container = document.getElementById(`${category}-colors`);
        container.querySelectorAll('.color-option').forEach(item => item.classList.remove('selected'));
        element.classList.add('selected');
    }
    renderCharacter();
}

function animateCharacter() {
    const svg = document.getElementById('character-svg');
    svg.classList.add('outfit-change');
    setTimeout(() => svg.classList.remove('outfit-change'), 500);
}

function renderCharacter() {
    const hairStyle = HAIR_STYLES[state.hair.style];
    elements.backHair.innerHTML = hairStyle.back.replace(/{color}/g, state.hair.color);
    elements.frontHair.innerHTML = hairStyle.front.replace(/{color}/g, state.hair.color);
    elements.clothes.innerHTML = CLOTHES_STYLES[state.clothes.style].svg.replace(/{color}/g, state.clothes.color);
    elements.shoes.innerHTML = SHOES_STYLES[state.shoes.style].svg.replace(/{color}/g, state.shoes.color);
    elements.accessories.innerHTML = ACCESSORIES_STYLES[state.accessories.style].svg.replace(/{color}/g, state.accessories.color);
    renderExpression();
}

function renderExpression() {
    const expr = EXPRESSIONS[state.expression];
    if (elements.mouth) elements.mouth.setAttribute('d', expr.mouth);
    const headGroup = document.getElementById('head-group');
    if (headGroup) {
        const paths = headGroup.querySelectorAll('path');
        if (paths.length >= 2) {
            paths[paths.length - 2].setAttribute('d', expr.eyebrowLeft);
            paths[paths.length - 1].setAttribute('d', expr.eyebrowRight);
        }
    }
}

function setupSaveButton() {
    elements.saveBtn.addEventListener('click', exportCharacter);
}

function exportCharacter() {
    const svg = document.getElementById('character-svg');
    const canvas = elements.canvas;
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 1000;
    const bgColors = { pink: '#FFF8FB', blue: '#F0F8FF', purple: '#F8F0FF', green: '#F0FFF8', yellow: '#FFFBF0', dark: '#2A1F3A' };
    ctx.fillStyle = bgColors[state.background] || '#FFF8FB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = function() {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.font = 'bold 30px Arial';
        ctx.fillStyle = '#FF69B4';
        ctx.textAlign = 'center';
        ctx.fillText('✨ 我的可爱形象 ✨', canvas.width / 2, 50);
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `可爱形象-${Date.now()}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(url);
    };
    img.src = url;
}

function setupResetButton() {
    elements.resetBtn.addEventListener('click', resetCharacter);
}

function resetCharacter() {
    state.hair = { style: 'long', color: '#FFB6C1' };
    state.clothes = { style: 'dress1', color: '#FF69B4' };
    state.shoes = { style: 'flats', color: '#FF1493' };
    state.accessories = { style: 'bow', color: '#FFD700' };
    state.background = 'pink';
    state.expression = 'happy';
    document.querySelectorAll('.option-item').forEach(item => item.classList.remove('selected'));
    document.querySelectorAll('.color-option').forEach(item => item.classList.remove('selected'));
    document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.expr-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-bg="pink"]').classList.add('active');
    document.querySelector('[data-expr="happy"]').classList.add('active');
    elements.characterContainer.style.background = BACKGROUNDS.pink.gradient;
    animateCharacter();
    renderCharacter();
}

document.addEventListener('DOMContentLoaded', init);
