// 选择器与优先级 - 交互脚本

// 添加页面样式
const pageStyle = document.createElement('style');
pageStyle.textContent = `
    .container-box {
        border: 2px solid #e5e7eb;
        padding: 1rem;
        border-radius: 8px;
    }
    
    .container-box h3 {
        margin-top: 0;
    }
    
    .container-box p {
        margin: 0.5rem 0;
        padding: 8px;
        border-radius: 4px;
        transition: all 0.3s;
    }
    
    .nested {
        border: 2px dashed #d1d5db;
        margin-top: 1rem;
        padding: 0.5rem;
        border-radius: 4px;
    }
    
    /* 伪类样式 */
    .pseudo-list {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
    
    .item {
        padding: 1rem;
        background: #f3f4f6;
        border-radius: 4px;
        transition: all 0.3s;
        cursor: pointer;
    }
    
    .item:first-child {
        background: #fef3c7;
        border-left: 4px solid #f59e0b;
    }
    
    .item:last-child {
        background: #dbeafe;
        border-left: 4px solid #3b82f6;
    }
    
    .item:hover {
        background: #fce7f3;
        transform: translateX(10px);
    }
    
    .pseudo-button {
        background: #3b82f6;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
        margin-right: 1rem;
        transition: all 0.3s;
    }
    
    .pseudo-button:hover {
        background: #2563eb;
        transform: scale(1.05);
    }
    
    .pseudo-button:active {
        background: #1e40af;
        transform: scale(0.95);
    }
    
    .pseudo-input {
        padding: 0.75rem;
        border: 2px solid #d1d5db;
        border-radius: 4px;
        font-size: 1rem;
        transition: all 0.3s;
    }
    
    .pseudo-input:focus {
        border-color: #3b82f6;
        outline: 2px solid #93c5fd;
    }
    
    /* 伪元素样式 */
    .pseudo-element-demo {
        font-size: 1.1rem;
        line-height: 1.8;
    }
    
    .pseudo-element-demo::first-letter {
        font-size: 2em;
        font-weight: bold;
        color: #3b82f6;
        float: left;
        margin-right: 5px;
        line-height: 1;
    }
    
    .pseudo-element-demo::before {
        content: "📝 ";
    }
    
    .pseudo-element-demo::after {
        content: " ✓";
        color: #10b981;
        font-weight: bold;
    }
    
    .quote-demo {
        position: relative;
        padding: 1.5rem 1.5rem 1.5rem 3rem;
        background: #f3f4f6;
        border-left: 4px solid #3b82f6;
        border-radius: 4px;
        font-style: italic;
        margin: 1rem 0;
    }
    
    .quote-demo::before {
        content: open-quote;
        position: absolute;
        left: 10px;
        top: 10px;
        font-size: 3em;
        color: #3b82f6;
        line-height: 1;
    }
    
    /* 优先级计算器样式 */
    .specificity-display {
        text-align: center;
    }
    
    .specificity-parts {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
        margin: 1.5rem 0;
    }
    
    .part {
        background: white;
        padding: 1rem;
        border-radius: 8px;
        border: 2px solid #e5e7eb;
    }
    
    .part-value {
        font-size: 2rem;
        font-weight: bold;
        color: #3b82f6;
        margin-bottom: 0.5rem;
    }
    
    .part-label {
        font-size: 0.875rem;
        color: #6b7280;
    }
    
    .total-specificity {
        background: #3b82f6;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        font-size: 1.25rem;
        font-weight: bold;
    }
    
    .total-specificity span {
        font-size: 1.5rem;
    }
    
    .specificity-example {
        background: #f3f4f6;
        padding: 0.75rem;
        margin: 0.5rem 0;
        border-radius: 4px;
        font-family: monospace;
        display: flex;
        justify-content: space-between;
    }
    
    .priority-test {
        padding: 2rem;
        text-align: center;
        font-size: 1.5rem;
        font-weight: bold;
        border-radius: 8px;
        transition: all 0.3s;
    }
`;
document.head.appendChild(pageStyle);

// 示例1：组合选择器
const combinatorType = document.getElementById('combinatorType');
const combinatorDemo = document.getElementById('combinatorDemo');
const combinatorCode = document.getElementById('combinatorCode');

const combinatorStyles = {
    descendant: {
        css: `div p {
    background: #fef3c7;
    padding: 8px;
    border-radius: 4px;
}`,
        description: '后代选择器：选择div内所有的p元素（包括嵌套）',
        apply: () => {
            const allP = combinatorDemo.querySelectorAll('p');
            for (const p of allP) {
                p.style.background = '';
            }
            
            const containerP = combinatorDemo.querySelectorAll('div p');
            for (const p of containerP) {
                p.style.background = '#fef3c7';
            }
        }
    },
    child: {
        css: `div > p {
    background: #dbeafe;
    padding: 8px;
    border-radius: 4px;
}`,
        description: '子元素选择器：只选择div的直接子元素p（不包括嵌套）',
        apply: () => {
            const allP = combinatorDemo.querySelectorAll('p');
            for (const p of allP) {
                p.style.background = '';
            }
            
            const containerBox = combinatorDemo.querySelector('.container-box');
            if (containerBox) {
                for (const child of containerBox.children) {
                    if (child.tagName === 'P') {
                        child.style.background = '#dbeafe';
                    }
                }
            }
        }
    },
    adjacent: {
        css: `h3 + p {
    background: #fce7f3;
    padding: 8px;
    border-radius: 4px;
}`,
        description: '相邻兄弟选择器：选择紧接在h3后的第一个p元素',
        apply: () => {
            const allP = combinatorDemo.querySelectorAll('p');
            for (const p of allP) {
                p.style.background = '';
            }
            
            const h3 = combinatorDemo.querySelector('h3');
            if (h3 && h3.nextElementSibling && h3.nextElementSibling.tagName === 'P') {
                h3.nextElementSibling.style.background = '#fce7f3';
            }
        }
    },
    sibling: {
        css: `h3 ~ p {
    background: #dcfce7;
    padding: 8px;
    border-radius: 4px;
}`,
        description: '通用兄弟选择器：选择h3后的所有p兄弟元素',
        apply: () => {
            const allP = combinatorDemo.querySelectorAll('p');
            for (const p of allP) {
                p.style.background = '';
            }
            
            const h3 = combinatorDemo.querySelector('h3');
            let sibling = h3?.nextElementSibling;
            while (sibling) {
                if (sibling.tagName === 'P') {
                    sibling.style.background = '#dcfce7';
                }
                sibling = sibling.nextElementSibling;
            }
        }
    }
};

function updateCombinator() {
    const selected = combinatorType.value;
    const style = combinatorStyles[selected];
    
    if (style) {
        combinatorCode.textContent = style.css;
        style.apply();
    }
}

combinatorType.addEventListener('change', updateCombinator);
updateCombinator();

// 示例4：优先级计算器
const selectorInput = document.getElementById('selectorInput');
const inlineCount = document.getElementById('inlineCount');
const idCount = document.getElementById('idCount');
const classCount = document.getElementById('classCount');
const elementCount = document.getElementById('elementCount');
const totalSpecificity = document.getElementById('totalSpecificity');

function calculateSpecificity(selector) {
    if (!selector) return { inline: 0, ids: 0, classes: 0, elements: 0, total: 0 };
    
    // 简化的优先级计算（实际更复杂）
    const ids = (selector.match(/#[\w-]+/g) || []).length;
    const classes = (selector.match(/\.[\w-]+/g) || []).length;
    const pseudoClasses = (selector.match(/:(?!not)[\w-]+/g) || []).length;
    const attributes = (selector.match(/\[[\w\-]+\]/g) || []).length;
    const elements = (selector.match(/(?:^|\s)(?!\.|\#)[a-z]+/gi) || []).length;
    const pseudoElements = (selector.match(/::[\w-]+/g) || []).length;
    
    const classesTotal = classes + pseudoClasses + attributes;
    const elementsTotal = elements + pseudoElements;
    
    const total = (ids * 100) + (classesTotal * 10) + elementsTotal;
    
    return {
        inline: 0,
        ids: ids,
        classes: classesTotal,
        elements: elementsTotal,
        total: total
    };
}

function updateSpecificity() {
    const selector = selectorInput.value.trim();
    const spec = calculateSpecificity(selector);
    
    inlineCount.textContent = spec.inline;
    idCount.textContent = spec.ids;
    classCount.textContent = spec.classes;
    elementCount.textContent = spec.elements;
    totalSpecificity.textContent = spec.total;
}

selectorInput.addEventListener('input', updateSpecificity);

// 设置默认值
selectorInput.value = '#header .nav li a:hover';
updateSpecificity();

// 示例5：优先级实战
const priorityTest = document.getElementById('priorityTest');

window.applyRule = function(ruleType) {
    // 移除所有样式
    priorityTest.style.color = '';
    priorityTest.style.cssText = '';
    
    const testElement = document.getElementById('priorityTest');
    
    switch(ruleType) {
        case 'element':
            // 元素选择器：优先级 1
            testElement.style.cssText = 'color: gray !important';
            setTimeout(() => {
                testElement.style.cssText = 'color: gray';
            }, 0);
            alert('应用元素选择器：div { color: gray; } - 优先级: 1');
            break;
        case 'class':
            // 类选择器：优先级 10
            testElement.style.cssText = 'color: blue';
            alert('应用类选择器：.priority-test { color: blue; } - 优先级: 10');
            break;
        case 'id':
            // ID选择器：优先级 100
            testElement.style.cssText = 'color: red';
            alert('应用ID选择器：#priorityTest { color: red; } - 优先级: 100');
            break;
        case 'combined':
            // 组合选择器：优先级 11
            testElement.style.cssText = 'color: green';
            alert('应用组合选择器：div.priority-test { color: green; } - 优先级: 11');
            break;
        case 'important':
            // !important
            testElement.style.cssText = 'color: purple !important';
            alert('应用!important：color: purple !important - 覆盖所有规则！');
            break;
    }
};

// 初始化：应用ID选择器
priorityTest.style.color = 'red';
