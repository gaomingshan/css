// 高级布局 - 交互脚本

// 添加页面样式
const pageStyle = document.createElement('style');
pageStyle.textContent = `
    /* Flexbox 样式 */
    .flex-container {
        display: flex;
        min-height: 250px;
        background: #f9fafb;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        padding: 10px;
    }
    
    .flex-item {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        margin: 5px;
        border-radius: 8px;
        font-size: 1.25rem;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 60px;
    }
    
    /* Grid 样式 */
    .grid-container {
        display: grid;
        background: #f9fafb;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        padding: 10px;
    }
    
    .grid-item {
        background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
        color: white;
        padding: 30px;
        border-radius: 8px;
        font-size: 1.25rem;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    /* Grid 区域样式 */
    .grid-area-container {
        display: grid;
        grid-template-areas:
            "header header header"
            "sidebar main main"
            "footer footer footer";
        grid-template-columns: 200px 1fr 1fr;
        gap: 10px;
        background: #f9fafb;
        padding: 10px;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        min-height: 400px;
    }
    
    .grid-area-item {
        padding: 20px;
        border-radius: 8px;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.1rem;
    }
    
    .header {
        grid-area: header;
        background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
        color: white;
    }
    
    .sidebar {
        grid-area: sidebar;
        background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
        color: white;
    }
    
    .main {
        grid-area: main;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
    }
    
    .footer {
        grid-area: footer;
        background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
        color: white;
    }
    
    /* 定位样式 */
    .position-container {
        position: relative;
        background: #f9fafb;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        padding: 20px;
        min-height: 300px;
    }
    
    .position-reference {
        background: #e0e7ff;
        border: 2px dashed #818cf8;
        padding: 20px;
        min-height: 200px;
        position: relative;
    }
    
    .position-element {
        background: #fbbf24;
        color: #78350f;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: bold;
        display: inline-block;
    }
    
    /* 布局示例样式 */
    .holy-grail-layout {
        display: grid;
        grid-template-areas:
            "header header header"
            "nav main aside"
            "footer footer footer";
        grid-template-columns: 150px 1fr 150px;
        gap: 10px;
        min-height: 400px;
    }
    
    .layout-header {
        grid-area: header;
        background: #3b82f6;
        color: white;
        padding: 20px;
        border-radius: 8px;
    }
    
    .layout-nav {
        grid-area: nav;
        background: #8b5cf6;
        color: white;
        padding: 20px;
        border-radius: 8px;
    }
    
    .layout-main {
        grid-area: main;
        background: #10b981;
        color: white;
        padding: 20px;
        border-radius: 8px;
    }
    
    .layout-aside {
        grid-area: aside;
        background: #f59e0b;
        color: white;
        padding: 20px;
        border-radius: 8px;
    }
    
    .layout-footer {
        grid-area: footer;
        background: #ef4444;
        color: white;
        padding: 20px;
        border-radius: 8px;
    }
    
    .card-grid-layout {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
    }
    
    .card {
        background: white;
        border: 2px solid #e5e7eb;
        border-radius: 8px;
        padding: 20px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .navbar-layout {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1f2937;
        padding: 15px 30px;
        border-radius: 8px;
    }
    
    .navbar-layout .logo {
        color: white;
        font-size: 1.5rem;
        font-weight: bold;
    }
    
    .navbar-layout .nav-links {
        display: flex;
        gap: 20px;
    }
    
    .navbar-layout .nav-links a {
        color: white;
        text-decoration: none;
    }
`;
document.head.appendChild(pageStyle);

// Flexbox 示例1
const flexDirection = document.getElementById('flexDirection');
const justifyContent = document.getElementById('justifyContent');
const alignItems = document.getElementById('alignItems');
const flexDemo1 = document.getElementById('flexDemo1');
const flexCode1 = document.getElementById('flexCode1');

function updateFlexDemo1() {
    const direction = flexDirection.value;
    const justify = justifyContent.value;
    const align = alignItems.value;
    
    flexDemo1.style.flexDirection = direction;
    flexDemo1.style.justifyContent = justify;
    flexDemo1.style.alignItems = align;
    
    flexCode1.textContent = `.container {
    display: flex;
    flex-direction: ${direction};
    justify-content: ${justify};
    align-items: ${align};
}`;
}

flexDirection.addEventListener('change', updateFlexDemo1);
justifyContent.addEventListener('change', updateFlexDemo1);
alignItems.addEventListener('change', updateFlexDemo1);
updateFlexDemo1();

// Flexbox 示例2
const flexGrow1 = document.getElementById('flexGrow1');
const flexGrow2 = document.getElementById('flexGrow2');
const flexGrow3 = document.getElementById('flexGrow3');
const flexItem1 = document.getElementById('flexItem1');
const flexItem2 = document.getElementById('flexItem2');
const flexItem3 = document.getElementById('flexItem3');
const flexGrowValue1 = document.getElementById('flexGrowValue1');
const flexGrowValue2 = document.getElementById('flexGrowValue2');
const flexGrowValue3 = document.getElementById('flexGrowValue3');
const flexCode2 = document.getElementById('flexCode2');

function updateFlexDemo2() {
    const grow1 = flexGrow1.value;
    const grow2 = flexGrow2.value;
    const grow3 = flexGrow3.value;
    
    flexItem1.style.flexGrow = grow1;
    flexItem2.style.flexGrow = grow2;
    flexItem3.style.flexGrow = grow3;
    
    flexGrowValue1.textContent = grow1;
    flexGrowValue2.textContent = grow2;
    flexGrowValue3.textContent = grow3;
    
    flexCode2.textContent = `.item1 { flex-grow: ${grow1}; }
.item2 { flex-grow: ${grow2}; }
.item3 { flex-grow: ${grow3}; }`;
}

flexGrow1.addEventListener('input', updateFlexDemo2);
flexGrow2.addEventListener('input', updateFlexDemo2);
flexGrow3.addEventListener('input', updateFlexDemo2);
updateFlexDemo2();

// Grid 示例1
const gridColumns = document.getElementById('gridColumns');
const gridGap = document.getElementById('gridGap');
const gridDemo1 = document.getElementById('gridDemo1');
const gridGapValue = document.getElementById('gridGapValue');
const gridCode1 = document.getElementById('gridCode1');

function updateGridDemo1() {
    const columns = gridColumns.value;
    const gap = gridGap.value + 'px';
    
    gridDemo1.style.gridTemplateColumns = columns;
    gridDemo1.style.gap = gap;
    
    gridGapValue.textContent = gap;
    
    gridCode1.textContent = `.container {
    display: grid;
    grid-template-columns: ${columns};
    gap: ${gap};
}`;
}

gridColumns.addEventListener('change', updateGridDemo1);
gridGap.addEventListener('input', updateGridDemo1);
updateGridDemo1();

// 定位示例
const positionType = document.getElementById('positionType');
const positionElement = document.getElementById('positionElement');
const positionCode = document.getElementById('positionCode');

function updatePosition() {
    const position = positionType.value;
    
    // 重置样式
    positionElement.style.position = position;
    positionElement.style.top = '';
    positionElement.style.left = '';
    positionElement.style.right = '';
    positionElement.style.bottom = '';
    
    let codeText = `.element {\n    position: ${position};\n`;
    
    switch(position) {
        case 'static':
            codeText += `    /* 默认定位，不受top/left等影响 */\n`;
            break;
        case 'relative':
            positionElement.style.top = '20px';
            positionElement.style.left = '30px';
            codeText += `    top: 20px;\n    left: 30px;\n    /* 相对于原始位置偏移 */\n`;
            break;
        case 'absolute':
            positionElement.style.top = '50px';
            positionElement.style.right = '20px';
            codeText += `    top: 50px;\n    right: 20px;\n    /* 相对于最近的定位祖先 */\n`;
            break;
        case 'fixed':
            positionElement.style.top = '100px';
            positionElement.style.right = '20px';
            codeText += `    top: 100px;\n    right: 20px;\n    /* 相对于视口固定 */\n`;
            break;
        case 'sticky':
            positionElement.style.top = '10px';
            codeText += `    top: 10px;\n    /* 滚动到指定位置时固定 */\n`;
            break;
    }
    
    codeText += `}`;
    positionCode.textContent = codeText;
}

positionType.addEventListener('change', updatePosition);
updatePosition();

// 布局示例
const layoutDemo = document.getElementById('layoutDemo');
const layoutCode = document.getElementById('layoutCode');

window.showLayout = function(layoutType) {
    switch(layoutType) {
        case 'holy-grail':
            layoutDemo.innerHTML = `
                <div class="holy-grail-layout">
                    <header class="layout-header">Header</header>
                    <nav class="layout-nav">Navigation</nav>
                    <main class="layout-main">Main Content</main>
                    <aside class="layout-aside">Sidebar</aside>
                    <footer class="layout-footer">Footer</footer>
                </div>
            `;
            layoutCode.textContent = `.container {
    display: grid;
    grid-template-areas:
        "header header header"
        "nav main aside"
        "footer footer footer";
    grid-template-columns: 150px 1fr 150px;
    gap: 10px;
}

.header { grid-area: header; }
.nav { grid-area: nav; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }`;
            break;
            
        case 'card-grid':
            layoutDemo.innerHTML = `
                <div class="card-grid-layout">
                    <div class="card">Card 1</div>
                    <div class="card">Card 2</div>
                    <div class="card">Card 3</div>
                    <div class="card">Card 4</div>
                    <div class="card">Card 5</div>
                    <div class="card">Card 6</div>
                </div>
            `;
            layoutCode.textContent = `.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
}

/* 响应式卡片网格，自动调整列数 */`;
            break;
            
        case 'navbar':
            layoutDemo.innerHTML = `
                <nav class="navbar-layout">
                    <div class="logo">Logo</div>
                    <div class="nav-links">
                        <a href="#">Home</a>
                        <a href="#">About</a>
                        <a href="#">Contact</a>
                    </div>
                </nav>
            `;
            layoutCode.textContent = `.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 30px;
}

.nav-links {
    display: flex;
    gap: 20px;
}`;
            break;
    }
};
