# CSS 交互式学习平台

一个完整的、可交互的CSS学习平台，涵盖17个核心主题，每个主题都包含详细文档和实时交互示例。

## 🎯 项目特点

- ✅ **成体系**：按照CSS知识体系从基础到高级完整覆盖
- ✅ **有深度**：每个主题都有详细的文档说明和MDN参考链接
- ✅ **有广度**：涵盖CSS所有重要知识点，共17个主题
- ✅ **可交互**：实时调整参数，立即查看效果
- ✅ **纯静态**：无需后端，直接在浏览器中运行

## 📚 主题列表

1. **CSS 基础与语法** - CSS简介、语法结构、引入方式
2. **选择器与优先级** - 各类选择器、优先级计算、伪类伪元素
3. **盒模型与布局基础** - 盒模型、box-sizing、display属性
4. **边距、内边距与边框** - margin、padding、border、阴影
5. **背景与渐变** - background属性、线性渐变、径向渐变
6. **字体与文本样式** - 字体族、文本对齐、装饰
7. **颜色与透明度** - 颜色表示法、透明度
8. **高级布局** - 浮动、定位、Flexbox、Grid
9. **响应式设计** - 媒体查询、断点、响应式单位
10. **动画与过渡** - transition、animation、transform
11. **视觉效果与滤镜** - filter、混合模式、clip-path
12. **CSS 变量** - 自定义属性、动态主题
13. **预处理器** - Sass、Less、PostCSS
14. **CSS 架构** - BEM、OOCSS、SMACSS
15. **可访问性** - 焦点样式、打印样式
16. **浏览器兼容性** - 前缀、@supports、调试
17. **性能优化** - 选择器优化、关键CSS

### ⭐ 特别推荐：经典布局大全

**layouts-showcase.html** - 专门的布局展示页面，包含：
- 📖 CSS布局发展史时间轴（从Table到Grid）
- 🎯 8种经典布局案例：圣杯、三栏、博客、瀑布流、卡片网格、Dashboard、侧边栏、响应式
- 💻 每种布局的多种实现方式对比
- 📝 完整的代码示例和最佳实践

详见 [LAYOUTS_GUIDE.md](LAYOUTS_GUIDE.md)

## 🚀 快速开始

1. 打开 `index.html` 查看主页
2. 点击任意主题卡片进入学习
3. 在每个主题页面中：
   - 左侧：阅读详细文档
   - 右侧：操作交互示例
   - 实时查看代码和效果

## 📁 项目结构

```
css/
├── index.html              # 主页
├── README.md               # 项目说明
├── pages/                  # 主题页面
│   ├── 01-basics.html
│   ├── 02-selectors.html
│   ├── 03-box-model.html
│   ├── 04-spacing.html
│   ├── 05-background.html
│   ├── 06-typography.html
│   ├── 07-colors.html
│   ├── 08-advanced-layout.html
│   ├── 09-responsive.html
│   ├── 10-animation.html
│   ├── 11-effects.html
│   ├── 12-variables.html
│   ├── 13-preprocessors.html
│   ├── 14-architecture.html
│   ├── 15-accessibility.html
│   ├── 16-compatibility.html
│   └── 17-optimization.html
├── styles/                 # 样式文件
│   ├── main.css           # 主页样式
│   └── topic.css          # 主题页面公共样式
└── scripts/               # 交互脚本
    ├── 01-basics.js
    ├── 02-selectors.js
    ├── 08-advanced-layout.js
    └── 10-animation.js
```

## 🎨 核心页面说明

### 完整交互页面（重点推荐）

这些页面包含完整的交互示例和详细文档：

1. **01-basics.html** - CSS基础语法，实时修改属性
2. **02-selectors.html** - 选择器演示，优先级计算器
3. **03-box-model.html** - 盒模型可视化
4. **05-background.html** - 渐变生成器
5. **08-advanced-layout.html** - Flexbox/Grid实时布局器
6. **10-animation.html** - 动画和过渡控制器

### 文档页面

其他页面包含完整的文档说明和基础示例，可以根据需要继续扩展交互功能。

## 💡 使用建议

1. **系统学习**：按照1-17的顺序学习，逐步掌握CSS
2. **重点突破**：直接跳转到感兴趣的主题深入学习
3. **实践为主**：多操作交互示例，理解参数变化的效果
4. **参考文档**：点击MDN链接查看更详细的官方文档

## 🔧 技术栈

- 纯HTML/CSS/JavaScript
- 无依赖，无需构建工具
- 现代浏览器支持

## 📖 学习路径建议

### 初学者路径
1 → 2 → 3 → 4 → 5 → 6 → 7

### 进阶路径
8 → 9 → 10 → 11 → 12

### 工程化路径
13 → 14 → 15 → 16 → 17

## 🌟 特色功能

- **实时编辑**：修改参数立即看到效果
- **代码同步**：显示当前样式对应的CSS代码
- **视觉化**：通过图形和动画理解抽象概念
- **对比学习**：多种方案并排对比

## 📝 后续扩展

项目采用模块化设计，可以轻松扩展：

- 添加更多交互示例
- 增加练习题和挑战
- 集成代码编辑器
- 添加用户进度跟踪

## 🤝 贡献

欢迎提出建议和改进意见！

## 📄 License

MIT License - 自由使用和学习

---

**开始你的CSS学习之旅吧！🚀**
