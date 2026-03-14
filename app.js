/**
 * 可爱换装小游戏 - AI图片 + SVG动画版
 * 新设计：使用AI生成图片作为基础，配合CSS滤镜和SVG动画
 */

// ==================== 配置数据 ====================

const PRESET_COLORS = [
    { hex: '#FFB6C1', name: '浅粉' },
    { hex: '#FF69B4', name: '热粉' },
    { hex: '#FF1493', name: '深粉' },
    { hex: '#FFA500', name: '橙色' },
    { hex: '#FFD700', name: '金色' },
    { hex: '#32CD32', name: '绿色' },
    { hex: '#00CED1', name: '青色' },
    { hex: '#4169E1', name: '蓝色' },
    { hex: '#9370DB', name: '紫色' },
    { hex: '#FF6B6B', name: '珊瑚' },
    { hex: '#4ECDC4', name: '薄荷' },
    { hex: '#95E1D3', name: '浅绿' }
];

const BACKGROUNDS = {
    pink: { name: '粉色', gradient: 'linear-gradient(180deg, #FFF8FB 0%, #FFF0F5 100%)', frameColor: 'rgba(255, 182, 193, 0.3)' },
    blue: { name: '蓝色', gradient: 'linear-gradient(180deg, #F0F8FF 0%, #E0F0FF 100%)', frameColor: 'rgba(135, 206, 235, 0.3)' },
    purple: { name: '紫色', gradient: 'linear-gradient(180deg, #F8F0FF 0%, #F0E0FF 100%)', frameColor: 'rgba(147, 112, 219, 0.3)' },
    green: { name: '绿色', gradient: 'linear-gradient(180deg, #F0FFF8 0%, #E0FFF0 100%)', frameColor: 'rgba(144, 238, 144, 0.3)' },
    yellow: { name: '黄色', gradient: 'linear-gradient(180deg, #FFFBF0 0%, #FFF5E0 100%)', frameColor: 'rgba(255, 215, 0, 0.3)' },
    dark: { name: '深色', gradient: 'linear-gradient(180deg, #3A2F4A 0%, #2A1F3A 100%)', frameColor: 'rgba(100, 80, 120, 0.5)' }
};

const EXPRESSIONS = {
    happy: { name: '开心', class: 'happy' },
    smile: { name: '微笑', class: 'smile' },
    wink: { name: '眨眼', class: 'wink' },
    surprised: { name: '惊讶', class: 'surprised' },
    love: { name: '喜欢', class: 'love' },
    sleepy: { name: '困倦', class: 'sleepy' }
};

const OUTFITS = {
    base: { name: '粉色洛丽塔', file: 'character_base.png', category: 'base' },
    hair_long: { name: '长发飘飘', file: 'hair_long.png', category: 'hair' },
    hair_short: { name: '俏皮短发', file: 'hair_short.png', category: 'hair' },
    dress_cute: { name: '可爱连衣裙', file: 'dress_cute.png', category: 'dress' },
    dress_school: { name: '学院制服', file: 'dress_school.png', category: 'dress' },
    dress_sweater: { name: '温暖毛衣', file: 'dress_sweater.png', category: 'dress' },
    shoes_ballet: { name: '芭蕾鞋款', file: 'shoes_ballet.png', category: 'shoes' },
    shoes_sneakers: { name: '运动风', file: 'shoes_sneakers.png', category: 'shoes' }
};

const ACCESSORIES = {
    bow: { name: '蝴蝶结', file: 'accessories_bow.png', position: 'head' },
    glasses: { name: '眼镜', file: 'accessories_glasses.png', position: 'face' },
    none: { name: '无配饰', file: null, position: null }
};

// ==================== 状态管理 ====================

const state = {
    outfit: 'base',
    accessory: 'bow',
    background: 'pink',
    expression: 'happy',
    filters: {
        hue: 0,
        saturate: 100,
        brightness: 100
    },
    color: '#FFB6C1'
};

// ==================== DOM 元素 ====================

const elements = {
    characterBase: document.getElementById('character-base'),
    characterBaseWrapper: document.getElementById('character-base-wrapper'),
    characterContainer: document.getElementById('character-container'),
    characterFrame: document.getElementById('character-frame'),
    expressionOverlay: document.getElementById('expression-overlay'),
    eyesGroup: document.getElementById('eyes-group'),
    mouth: document.getElementById('mouth'),
    accessoryLayer: document.getElementById('accessory-layer'),
    accessoryImg: document.getElementById('accessory-img'),
    sparkleContainer: document.getElementById('sparkle-container'),
    particleContainer: document.getElementById('particle-container'),
    danceOverlay: document.getElementById('dance-overlay'),
    currentOutfitImg: document.getElementById('current-outfit-img'),
    currentOutfitName: document.getElementById('current-outfit-name'),
    summaryOutfit: document.getElementById('summary-outfit'),
    summaryAccessory: document.getElementById('summary-accessory'),
    summaryColorDot: document.getElementById('summary-color-dot'),
    summaryColorName: document.getElementById('summary-color-name'),
    saveBtn: document.getElementById('save-btn'),
    resetBtn: document.getElementById('reset-btn'),
    hueSlider: document.getElementById('hue-slider'),
    saturateSlider: document.getElementById('saturate-slider'),
    brightnessSlider: document.getElementById('brightness-slider'),
    hueValue: document.getElementById('hue-value'),
    saturateValue: document.getElementById('saturate-value'),
    brightnessValue: document.getElementById('brightness-value'),
    customColor: document.getElementById('custom-color')
};

// ==================== 初始化 ====================

function init() {
    setupTabs();
    setupOutfitOptions();
    setupAccessoryOptions();
    setupBackgroundSwitcher();
    setupExpressionSwitcher();
    setupColorPicker();
    setupFilterSliders();
    setupSaveButton();
    setupResetButton();
    applyFilters();
    updateSummary();
}

// ==================== 标签页切换 ====================

function setupTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.category-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            panels.forEach(p => p.classList.remove('active'));
            document.getElementById(`${category}-tab`).classList.add('active');
            
            createSparkles();
        });
    });
}

// ==================== 套装选择 ====================

function setupOutfitOptions() {
    const options = document.querySelectorAll('#outfits-options .option-item');
    
    options.forEach(option => {
        option.addEventListener('click', () => {
            const key = option.dataset.key;
            const name = option.dataset.name;
            
            // 更新状态
            state.outfit = key;
            
            // 更新UI
            options.forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            
            // 更新角色图片
            const outfit = OUTFITS[key];
            if (outfit) {
                elements.characterBase.src = `./assets/${outfit.file}`;
                elements.currentOutfitImg.src = `./assets/${outfit.file}`;
                elements.currentOutfitName.textContent = outfit.name;
            }
            
            // 添加动画效果
            addBounceEffect();
            createSparkles();
            updateSummary();
        });
    });
}

// ==================== 配饰选择 ====================

function setupAccessoryOptions() {
    const options = document.querySelectorAll('#accessories-options .option-item');
    
    options.forEach(option => {
        option.addEventListener('click', () => {
            const key = option.dataset.key;
            const name = option.dataset.name;
            
            // 更新状态
            state.accessory = key;
            
            // 更新UI
            options.forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            
            // 更新配饰显示
            const accessory = ACCESSORIES[key];
            if (accessory) {
                if (key === 'none') {
                    elements.accessoryImg.classList.add('hidden');
                } else {
                    elements.accessoryImg.src = `./assets/${accessory.file}`;
                    elements.accessoryImg.dataset.type = key;
                    elements.accessoryImg.classList.remove('hidden');
                }
            }
            
            // 添加动画效果
            addBounceEffect();
            createSparkles();
            updateSummary();
        });
    });
}

// ==================== 背景切换 ====================

function setupBackgroundSwitcher() {
    const bgButtons = document.querySelectorAll('.bg-btn');
    
    bgButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const bg = btn.dataset.bg;
            state.background = bg;
            
            bgButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const bgData = BACKGROUNDS[bg];
            elements.characterContainer.style.background = bgData.gradient;
            elements.characterFrame.style.borderColor = bgData.frameColor;
            
            createSparkles();
        });
    });
}

// ==================== 表情切换 ====================

function setupExpressionSwitcher() {
    const exprButtons = document.querySelectorAll('.expr-btn');
    
    exprButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const expr = btn.dataset.expr;
            state.expression = expr;
            
            exprButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            applyExpression();
            createSparkles();
        });
    });
}

function applyExpression() {
    const expr = EXPRESSIONS[state.expression];
    
    // 移除所有表情类
    Object.values(EXPRESSIONS).forEach(e => {
        elements.eyesGroup.classList.remove(e.class);
        elements.mouth.classList.remove(e.class);
    });
    
    // 添加当前表情类
    if (expr) {
        elements.eyesGroup.classList.add(expr.class);
        elements.mouth.classList.add(expr.class);
    }
    
    // 特殊效果
    if (state.expression === 'wink') {
        setTimeout(() => {
            elements.characterBaseWrapper.style.transform = 'rotate(-3deg)';
            setTimeout(() => {
                elements.characterBaseWrapper.style.transform = '';
            }, 300);
        }, 100);
    }
}

// ==================== 颜色选择器 ====================

function setupColorPicker() {
    const colorOptions = document.querySelectorAll('.preset-colors .color-option');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const color = option.dataset.color;
            state.color = color;
            
            colorOptions.forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            
            elements.customColor.value = color;
            
            // 根据颜色自动调整滤镜
            autoAdjustFilters(color);
            applyFilters();
            updateSummary();
            createSparkles();
        });
    });
    
    // 自定义颜色
    elements.customColor.addEventListener('input', (e) => {
        const color = e.target.value;
        state.color = color;
        
        colorOptions.forEach(o => o.classList.remove('selected'));
        autoAdjustFilters(color);
        applyFilters();
        updateSummary();
    });
}

function autoAdjustFilters(hexColor) {
    // 将十六进制颜色转换为HSL
    const hsl = hexToHSL(hexColor);
    
    // 基础粉色大约是 340度色相
    const baseHue = 340;
    const hueRotate = hsl.h - baseHue;
    
    state.filters.hue = Math.round(hueRotate);
    state.filters.saturate = Math.round(hsl.s * 1.2);
    state.filters.brightness = Math.round(80 + hsl.l * 0.4);
    
    // 更新滑块
    elements.hueSlider.value = state.filters.hue;
    elements.saturateSlider.value = state.filters.saturate;
    elements.brightnessSlider.value = state.filters.brightness;
    
    updateFilterLabels();
}

function hexToHSL(hex) {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    
    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }
    
    return {
        h: h * 360,
        s: s * 100,
        l: l * 100
    };
}

// ==================== 滤镜滑块 ====================

function setupFilterSliders() {
    elements.hueSlider.addEventListener('input', (e) => {
        state.filters.hue = parseInt(e.target.value);
        updateFilterLabels();
        applyFilters();
    });
    
    elements.saturateSlider.addEventListener('input', (e) => {
        state.filters.saturate = parseInt(e.target.value);
        updateFilterLabels();
        applyFilters();
    });
    
    elements.brightnessSlider.addEventListener('input', (e) => {
        state.filters.brightness = parseInt(e.target.value);
        updateFilterLabels();
        applyFilters();
    });
}

function updateFilterLabels() {
    elements.hueValue.textContent = `${state.filters.hue}°`;
    elements.saturateValue.textContent = `${state.filters.saturate}%`;
    elements.brightnessValue.textContent = `${state.filters.brightness}%`;
}

function applyFilters() {
    const filterString = `hue-rotate(${state.filters.hue}deg) saturate(${state.filters.saturate}%) brightness(${state.filters.brightness}%)`;
    elements.characterBase.style.filter = filterString;
    elements.accessoryImg.style.filter = filterString;
}

// ==================== 动画效果 ====================

function addBounceEffect() {
    elements.characterBaseWrapper.classList.add('bounce-effect');
    setTimeout(() => {
        elements.characterBaseWrapper.classList.remove('bounce-effect');
    }, 600);
}

function createSparkles() {
    const sparkles = ['✨', '⭐', '💫', '🌟', '💖', '🎀'];
    const container = elements.sparkleContainer;
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.left = `${15 + Math.random() * 70}%`;
            sparkle.style.top = `${15 + Math.random() * 70}%`;
            sparkle.style.animationDelay = `${Math.random() * 0.2}s`;
            container.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1500);
        }, i * 80);
    }
}

function createSaveParticles() {
    const particles = ['💖', '✨', '⭐', '🎀', '💕', '🌸', '🎉', '💝'];
    const container = elements.particleContainer;
    const rect = elements.saveBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 24; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;
        
        const angle = (Math.PI * 2 * i) / 24;
        const distance = 120 + Math.random() * 180;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 120;
        
        particle.style.setProperty('--tx', `${tx}px`;
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.animationDelay = `${Math.random() * 0.3}s`;
        
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    }
}

function startDanceAnimation() {
    elements.characterBaseWrapper.classList.add('dance-animation');
    elements.danceOverlay.classList.add('show');
    
    setTimeout(() => {
        elements.characterBaseWrapper.classList.remove('dance-animation');
        elements.danceOverlay.classList.remove('show');
    }, 2000);
}

// ==================== 更新摘要面板 ====================

function updateSummary() {
    const outfit = OUTFITS[state.outfit];
    const accessory = ACCESSORIES[state.accessory];
    const colorData = PRESET_COLORS.find(c => c.hex === state.color) || { name: '自定义' };
    
    elements.summaryOutfit.textContent = outfit ? outfit.name : '未知';
    elements.summaryAccessory.textContent = accessory ? accessory.name : '无';
    elements.summaryColorDot.style.background = state.color;
    elements.summaryColorName.textContent = colorData.name;
}

// ==================== 保存功能 ====================

function setupSaveButton() {
    elements.saveBtn.addEventListener('click', () => {
        createSaveParticles();
        startDanceAnimation();
        
        // 延迟执行保存，让动画先播放
        setTimeout(() => {
            exportCharacter();
        }, 500);
    });
}

function exportCharacter() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 800;
    
    // 填充背景
    const bgData = BACKGROUNDS[state.background];
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    
    // 解析渐变颜色
    const colors = parseGradientColors(bgData.gradient);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制角色
    const imagesToLoad = [];
    
    // 基础角色
    imagesToLoad.push({
        src: elements.characterBase.src,
        filter: getFilterString(),
        x: 100,
        y: 100,
        width: 600,
        height: 600
    });
    
    // 配饰
    if (state.accessory !== 'none') {
        const accessory = ACCESSORIES[state.accessory];
        imagesToLoad.push({
            src: `./assets/${accessory.file}`,
            filter: getFilterString(),
            x: 100,
            y: 100,
            width: 600,
            height: 600
        });
    }
    
    let loadedCount = 0;
    const loadedImages = [];
    
    imagesToLoad.forEach((imgData, index) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            loadedImages[index] = img;
            loadedCount++;
            
            if (loadedCount === imagesToLoad.length) {
                // 绘制所有图片
                loadedImages.forEach((img, i) => {
                    if (imagesToLoad[i].filter) {
                        ctx.filter = imagesToLoad[i].filter;
                    }
                    ctx.drawImage(
                        img,
                        imagesToLoad[i].x,
                        imagesToLoad[i].y,
                        imagesToLoad[i].width,
                        imagesToLoad[i].height
                    );
                });
                
                // 添加文字
                ctx.filter = 'none';
                ctx.font = 'bold 48px "Segoe UI", sans-serif';
                ctx.fillStyle = '#FF69B4';
                ctx.textAlign = 'center';
                ctx.shadowColor = 'rgba(255, 105, 180, 0.5)';
                ctx.shadowBlur = 10;
                ctx.fillText('✨ 我的可爱形象 ✨', canvas.width / 2, 60);
                
                // 下载
                const pngUrl = canvas.toDataURL('image/png');
                const downloadLink = document.createElement('a');
                downloadLink.href = pngUrl;
                downloadLink.download = `可爱形象-${Date.now()}.png`;
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
            }
        };
        img.src = imgData.src;
    });
}

function getFilterString() {
    return `hue-rotate(${state.filters.hue}deg) saturate(${state.filters.saturate}%) brightness(${state.filters.brightness}%)`;
}

function parseGradientColors(gradient) {
    // 简单解析线性渐变的颜色
    const matches = gradient.match(/#[a-fA-F0-9]{6}/g);
    return matches || ['#FFF8FB', '#FFF0F5'];
}

// ==================== 重置功能 ====================

function setupResetButton() {
    elements.resetBtn.addEventListener('click', resetCharacter);
}

function resetCharacter() {
    // 重置状态
    state.outfit = 'base';
    state.accessory = 'bow';
    state.background = 'pink';
    state.expression = 'happy';
    state.filters = { hue: 0, saturate: 100, brightness: 100 };
    state.color = '#FFB6C1';
    
    // 重置UI
    document.querySelectorAll('#outfits-options .option-item').forEach(item => {
        item.classList.remove('selected');
        if (item.dataset.key === 'base') item.classList.add('selected');
    });
    
    document.querySelectorAll('#accessories-options .option-item').forEach(item => {
        item.classList.remove('selected');
        if (item.dataset.key === 'bow') item.classList.add('selected');
    });
    
    document.querySelectorAll('.bg-btn').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.bg === 'pink') b.classList.add('active');
    });
    
    document.querySelectorAll('.expr-btn').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.expr === 'happy') b.classList.add('active');
    });
    
    document.querySelectorAll('.preset-colors .color-option').forEach(o => {
        o.classList.remove('selected');
        if (o.dataset.color === '#FFB6C1') o.classList.add('selected');
    });
    
    // 重置图片
    elements.characterBase.src = './assets/character_base.png';
    elements.currentOutfitImg.src = './assets/character_base.png';
    elements.currentOutfitName.textContent = '粉色洛丽塔';
    
    elements.accessoryImg.src = './assets/accessories_bow.png';
    elements.accessoryImg.dataset.type = 'bow';
    elements.accessoryImg.classList.remove('hidden');
    
    // 重置滤镜滑块
    elements.hueSlider.value = 0;
    elements.saturateSlider.value = 100;
    elements.brightnessSlider.value = 100;
    elements.customColor.value = '#FFB6C1';
    updateFilterLabels();
    
    // 重置背景
    elements.characterContainer.style.background = BACKGROUNDS.pink.gradient;
    elements.characterFrame.style.borderColor = BACKGROUNDS.pink.frameColor;
    
    // 重置表情
    applyExpression();
    applyFilters();
    updateSummary();
    
    // 添加动画效果
    addBounceEffect();
    createSparkles();
}

// ==================== 启动 ====================

document.addEventListener('DOMContentLoaded', init);
