// 布局切换功能
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.layout-tab');
    const demos = document.querySelectorAll('.layout-demo');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const layoutId = tab.dataset.layout;
            
            // 移除所有active类
            tabs.forEach(t => t.classList.remove('active'));
            demos.forEach(d => d.classList.remove('active'));
            
            // 添加active类到选中的tab
            tab.classList.add('active');
            
            // 查找对应的layout-demo元素并添加active类
            const targetDemo = document.getElementById(layoutId);
            if (targetDemo) {
                targetDemo.classList.add('active');
            } else {
                console.warn(`找不到id为"${layoutId}"的布局元素`);
                // 尝试显示第一个demo作为fallback
                if (demos.length > 0) {
                    demos[0].classList.add('active');
                }
            }
        });
    });
});
