// 动画与过渡 - 交互脚本

// 添加页面样式
const pageStyle = document.createElement('style');
pageStyle.textContent = `
    /* 过渡示例样式 */
    .transition-box {
        width: 150px;
        height: 150px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        font-weight: bold;
        cursor: pointer;
        margin: 20px auto;
    }
    
    .transition-box:hover {
        transform: scale(1.2);
        background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    }
    
    /* 动画示例样式 */
    .animation-box {
        width: 100px;
        height: 100px;
        background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        font-weight: bold;
        margin: 50px auto;
    }
    
    /* 动画关键帧 */
    @keyframes bounce {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-30px);
        }
    }
    
    @keyframes slide {
        0% {
            transform: translateX(-50px);
            opacity: 0;
        }
        50% {
            transform: translateX(50px);
            opacity: 1;
        }
        100% {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes rotate {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.2);
            opacity: 0.7;
        }
    }
    
    @keyframes shake {
        0%, 100% {
            transform: translateX(0);
        }
        10%, 30%, 50%, 70%, 90% {
            transform: translateX(-10px);
        }
        20%, 40%, 60%, 80% {
            transform: translateX(10px);
        }
    }
    
    /* Transform 示例样式 */
    .transform-box {
        width: 120px;
        height: 120px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        font-weight: bold;
        margin: 50px auto;
        transition: transform 0.3s ease;
    }
    
    /* 卡片动画样式 */
    .card-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        padding: 20px 0;
    }
    
    .animated-card {
        background: white;
        border: 2px solid #e5e7eb;
        border-radius: 12px;
        padding: 30px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .animated-card h3 {
        color: #1f2937;
        margin-bottom: 10px;
    }
    
    .animated-card p {
        color: #6b7280;
        margin: 0;
    }
    
    .card-1:hover {
        transform: translateY(-10px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }
    
    .card-2 {
        transition: transform 0.6s;
        transform-style: preserve-3d;
    }
    
    .card-2:hover {
        transform: rotateY(180deg);
    }
    
    .card-3:hover {
        transform: translateX(10px);
        opacity: 0.8;
    }
    
    /* 加载动画样式 */
    .loader-container {
        display: flex;
        justify-content: space-around;
        align-items: center;
        padding: 40px 20px;
        gap: 40px;
        flex-wrap: wrap;
    }
    
    .loader {
        position: relative;
    }
    
    /* 旋转加载器 */
    .spinner {
        width: 50px;
        height: 50px;
        border: 5px solid #e5e7eb;
        border-top-color: #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }
    
    /* 点状加载器 */
    .dots {
        display: flex;
        gap: 10px;
    }
    
    .dots span {
        width: 15px;
        height: 15px;
        background: #3b82f6;
        border-radius: 50%;
        display: inline-block;
        animation: bounce-loader 1.4s infinite ease-in-out both;
    }
    
    .dots span:nth-child(1) {
        animation-delay: -0.32s;
    }
    
    .dots span:nth-child(2) {
        animation-delay: -0.16s;
    }
    
    @keyframes bounce-loader {
        0%, 80%, 100% {
            transform: scale(0);
        }
        40% {
            transform: scale(1);
        }
    }
    
    /* 进度条加载器 */
    .progress-bar {
        width: 200px;
        height: 10px;
        background: #e5e7eb;
        border-radius: 10px;
        overflow: hidden;
    }
    
    .progress {
        width: 0;
        height: 100%;
        background: linear-gradient(90deg, #3b82f6, #8b5cf6);
        border-radius: 10px;
        animation: progress 2s ease-in-out infinite;
    }
    
    @keyframes progress {
        0% {
            width: 0;
        }
        50% {
            width: 100%;
        }
        100% {
            width: 0;
        }
    }
`;
document.head.appendChild(pageStyle);

// 过渡示例
const transitionDuration = document.getElementById('transitionDuration');
const timingFunction = document.getElementById('timingFunction');
const transitionBox = document.getElementById('transitionBox');
const transitionCode = document.getElementById('transitionCode');
const durationValue = document.getElementById('durationValue');

function updateTransition() {
    const duration = transitionDuration.value + 'ms';
    const timing = timingFunction.value;
    
    transitionBox.style.transition = `all ${duration} ${timing}`;
    durationValue.textContent = (transitionDuration.value / 1000) + 's';
    
    transitionCode.textContent = `.box {
    transition: all ${(transitionDuration.value / 1000)}s ${timing};
}

.box:hover {
    transform: scale(1.2);
    background: #ef4444;
}`;
}

transitionDuration.addEventListener('input', updateTransition);
timingFunction.addEventListener('change', updateTransition);
updateTransition();

// 动画示例
const animationName = document.getElementById('animationName');
const animationDuration = document.getElementById('animationDuration');
const iterationCount = document.getElementById('iterationCount');
const animationBox = document.getElementById('animationBox');
const playAnimation = document.getElementById('playAnimation');
const pauseAnimation = document.getElementById('pauseAnimation');
const animationCode = document.getElementById('animationCode');
const animDurationValue = document.getElementById('animDurationValue');

const animationKeyframes = {
    bounce: `@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-30px); }
}`,
    slide: `@keyframes slide {
    0% { transform: translateX(-50px); opacity: 0; }
    50% { transform: translateX(50px); opacity: 1; }
    100% { transform: translateX(0); opacity: 1; }
}`,
    rotate: `@keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}`,
    pulse: `@keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.2); opacity: 0.7; }
}`,
    shake: `@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
    20%, 40%, 60%, 80% { transform: translateX(10px); }
}`
};

function updateAnimation() {
    const name = animationName.value;
    const duration = animationDuration.value + 'ms';
    const iteration = iterationCount.value;
    
    animationBox.style.animation = `${name} ${duration} ease-in-out ${iteration}`;
    animDurationValue.textContent = (animationDuration.value / 1000) + 's';
    
    animationCode.textContent = `${animationKeyframes[name]}

.box {
    animation: ${name} ${(animationDuration.value / 1000)}s ease-in-out ${iteration === 'infinite' ? 'infinite' : iteration};
}`;
}

animationName.addEventListener('change', updateAnimation);
animationDuration.addEventListener('input', updateAnimation);
iterationCount.addEventListener('change', updateAnimation);

playAnimation.addEventListener('click', () => {
    animationBox.style.animationPlayState = 'running';
    updateAnimation();
});

pauseAnimation.addEventListener('click', () => {
    animationBox.style.animationPlayState = 'paused';
});

updateAnimation();

// Transform 示例
const translateX = document.getElementById('translateX');
const translateY = document.getElementById('translateY');
const scale = document.getElementById('scale');
const rotate = document.getElementById('rotate');
const transformBox = document.getElementById('transformBox');
const transformCode = document.getElementById('transformCode');
const resetTransform = document.getElementById('resetTransform');
const translateXValue = document.getElementById('translateXValue');
const translateYValue = document.getElementById('translateYValue');
const scaleValue = document.getElementById('scaleValue');
const rotateValue = document.getElementById('rotateValue');

function updateTransform() {
    const tx = translateX.value + 'px';
    const ty = translateY.value + 'px';
    const s = scale.value;
    const r = rotate.value + 'deg';
    
    transformBox.style.transform = `translateX(${tx}) translateY(${ty}) scale(${s}) rotate(${r})`;
    
    translateXValue.textContent = tx;
    translateYValue.textContent = ty;
    scaleValue.textContent = s;
    rotateValue.textContent = r;
    
    transformCode.textContent = `.box {
    transform: translateX(${tx}) translateY(${ty}) scale(${s}) rotate(${r});
}`;
}

translateX.addEventListener('input', updateTransform);
translateY.addEventListener('input', updateTransform);
scale.addEventListener('input', updateTransform);
rotate.addEventListener('input', updateTransform);

resetTransform.addEventListener('click', () => {
    translateX.value = 0;
    translateY.value = 0;
    scale.value = 1;
    rotate.value = 0;
    updateTransform();
});

updateTransform();
