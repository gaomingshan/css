// CSS 基础与语法 - 交互脚本

// 示例1：基本语法演示
const textColorInput = document.getElementById('textColor');
const fontSizeInput = document.getElementById('fontSize');
const bgColorInput = document.getElementById('bgColor');
const paddingInput = document.getElementById('padding');
const demoText = document.getElementById('demoText');
const cssCode1 = document.getElementById('cssCode1');
const fontSizeValue = document.getElementById('fontSizeValue');
const paddingValue = document.getElementById('paddingValue');

function updateDemo1() {
    const textColor = textColorInput.value;
    const fontSize = fontSizeInput.value + 'px';
    const bgColor = bgColorInput.value;
    const padding = paddingInput.value + 'px';
    
    // 更新元素样式
    demoText.style.color = textColor;
    demoText.style.fontSize = fontSize;
    demoText.style.backgroundColor = bgColor;
    demoText.style.padding = padding;
    
    // 更新值显示
    fontSizeValue.textContent = fontSize;
    paddingValue.textContent = padding;
    
    // 更新代码显示
    cssCode1.textContent = `#demoText {
    color: ${textColor};
    font-size: ${fontSize};
    background-color: ${bgColor};
    padding: ${padding};
}`;
}

// 绑定事件监听器
textColorInput.addEventListener('input', updateDemo1);
fontSizeInput.addEventListener('input', updateDemo1);
bgColorInput.addEventListener('input', updateDemo1);
paddingInput.addEventListener('input', updateDemo1);

// 初始化
updateDemo1();

// 示例3：按钮样式
const testButton1 = document.getElementById('testButton1');
const testButton2 = document.getElementById('testButton2');

// 动态添加样式
const style = document.createElement('style');
style.textContent = `
    .test-button {
        color: #ffffff;
        background-color: #3b82f6;
        padding: 10px 20px;
        border-radius: 4px;
        border: none;
        cursor: pointer;
        margin: 10px 10px 0 0;
        font-size: 1rem;
        transition: background-color 0.3s;
    }
    
    .test-button:hover {
        background-color: #2563eb;
    }
    
    .test-button-bad {
        color: #fff;
        BACKGROUND-COLOR: #3b82f6;
        padding: 10px 20px;
        border-radius: 4px;
        border: none;
        cursor: pointer;
        margin: 10px 10px 0 0;
        font-size: 1rem;
        transition: background-color 0.3s;
    }
    
    .test-button-bad:hover {
        background-color: #2563eb;
    }
    
    .external-demo {
        background: #dcfce7;
        padding: 1rem;
        border-radius: 8px;
        color: #166534;
        font-weight: bold;
    }
`;
document.head.appendChild(style);

// 示例4：选择器演示
const selectorType = document.getElementById('selectorType');
const selectorDemo = document.getElementById('selectorDemo');
const selectorCode = document.getElementById('selectorCode');

const selectorStyles = {
    element: {
        css: `p {
    background: #fef3c7;
    padding: 10px;
    border-radius: 4px;
    margin: 5px 0;
}`,
        apply: () => {
            const elements = selectorDemo.querySelectorAll('*');
            elements.forEach(el => {
                el.style.background = '';
                el.style.padding = '';
                el.style.borderRadius = '';
                el.style.margin = '';
            });
            
            const paragraphs = selectorDemo.querySelectorAll('p');
            paragraphs.forEach(p => {
                p.style.background = '#fef3c7';
                p.style.padding = '10px';
                p.style.borderRadius = '4px';
                p.style.margin = '5px 0';
            });
        }
    },
    class: {
        css: `.highlight {
    background: #dbeafe;
    padding: 10px;
    border-radius: 4px;
    border-left: 4px solid #3b82f6;
}`,
        apply: () => {
            const elements = selectorDemo.querySelectorAll('*');
            elements.forEach(el => {
                el.style.background = '';
                el.style.padding = '';
                el.style.borderRadius = '';
                el.style.borderLeft = '';
                el.style.margin = '';
            });
            
            const highlighted = selectorDemo.querySelector('.highlight');
            if (highlighted) {
                highlighted.style.background = '#dbeafe';
                highlighted.style.padding = '10px';
                highlighted.style.borderRadius = '4px';
                highlighted.style.borderLeft = '4px solid #3b82f6';
            }
        }
    },
    id: {
        css: `#special {
    background: #fce7f3;
    padding: 10px;
    border-radius: 4px;
    border: 2px solid #ec4899;
    font-weight: bold;
}`,
        apply: () => {
            const elements = selectorDemo.querySelectorAll('*');
            elements.forEach(el => {
                el.style.background = '';
                el.style.padding = '';
                el.style.borderRadius = '';
                el.style.border = '';
                el.style.fontWeight = '';
                el.style.margin = '';
            });
            
            const special = document.getElementById('special');
            if (special) {
                special.style.background = '#fce7f3';
                special.style.padding = '10px';
                special.style.borderRadius = '4px';
                special.style.border = '2px solid #ec4899';
                special.style.fontWeight = 'bold';
            }
        }
    },
    universal: {
        css: `* {
    background: #e0e7ff;
    padding: 8px;
    margin: 3px 0;
    border-radius: 4px;
}`,
        apply: () => {
            const elements = selectorDemo.querySelectorAll('*');
            elements.forEach(el => {
                el.style.background = '#e0e7ff';
                el.style.padding = '8px';
                el.style.margin = '3px 0';
                el.style.borderRadius = '4px';
            });
        }
    }
};

function updateSelector() {
    const selected = selectorType.value;
    const style = selectorStyles[selected];
    
    if (style) {
        selectorCode.textContent = style.css;
        style.apply();
    }
}

selectorType.addEventListener('change', updateSelector);

// 初始化选择器演示
updateSelector();
