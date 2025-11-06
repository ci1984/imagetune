# 🎨 ImageTune - 在线图片滤镜工具

一个简洁优雅的纯前端图片滤镜应用，支持一键应用多种专业滤镜效果。

## ✨ 功能特性

### 🚀 核心功能 (MVP)

- **📁 图片上传与预览** (F-01)
  - 支持 JPG、PNG 格式
  - 拖拽上传支持
  - 实时图片预览

- **🎛️ 实时滤镜切换** (F-02)
  - 直观的控制面板
  - 一键应用滤镜效果
  - 平滑的切换动画

- **🎨 专业滤镜效果** (F-03)
  - **黑白滤镜** (F-03.a): `filter: grayscale(100%)`
  - **复古滤镜** (F-03.b): `filter: sepia(100%)`
  - **模糊滤镜** (F-03.c): `filter: blur(3px)`
  - **高对比度** (F-03.d): `filter: contrast(150%)`

- **🔄 一键重置** (F-04)
  - 快速恢复原始图片状态
  - 清除所有应用效果

### 🎯 额外特性

- **⌨️ 键盘快捷键**
  - `Ctrl/Cmd + O`: 打开文件选择
  - `Ctrl/Cmd + R`: 重置滤镜
  - `ESC`: 重置滤镜

- **📱 响应式设计**
  - 完美适配移动设备
  - 优化的触控体验

- **🚀 性能优化**
  - 纯 CSS 滤镜，无性能损耗
  - 平滑的过渡动画
  - 智能内存管理

## 🛠️ 技术实现

### 技术栈
- **HTML5**: 文件上传、拖拽 API
- **CSS3**: Filter 属性、Flexbox/Grid 布局
- **Vanilla JavaScript**: ES6+ 类、事件处理

### 项目结构
```
ImageTune/
├── index.html          # 主页面结构
├── style.css          # 样式和滤镜定义
├── script.js          # 核心功能实现
└── README.md          # 项目说明文档
```

### 核心类设计

```javascript
class ImageTune {
    constructor()           // 初始化 DOM 引用和状态
    handleFileSelect()     // 文件验证和处理
    readAndDisplayImage()  // FileReader 图片读取
    applyFilter()          // CSS 滤镜应用
    resetFilters()         // 一键重置功能
}
```

## 🚀 快速开始

### 本地运行
1. 克隆或下载项目文件
2. 将所有文件放在同一目录下
3. 用浏览器打开 `index.html`

```bash
# 使用 Python 启动本地服务器 (推荐)
python -m http.server 8000
# 然后访问 http://localhost:8000

# 或使用 Node.js
npx serve .
# 然后访问 http://localhost:3000
```

### 在线部署
项目为纯静态文件，可直接部署到：
- GitHub Pages
- Netlify
- Vercel
- 任何静态文件托管服务

## 📋 使用说明

1. **上传图片**
   - 点击上传按钮选择文件
   - 或直接拖拽图片到上传区域

2. **应用滤镜**
   - 选择想要的滤镜效果
   - 实时预览处理结果

3. **重置效果**
   - 点击重置按钮恢复原图
   - 或使用键盘快捷键

## 🔧 自定义滤镜

### 添加新滤镜效果

1. **在 CSS 中定义滤镜类**：
```css
.filter-my-filter {
    filter: brightness(120%) saturate(150%);
}
```

2. **在 HTML 中添加按钮**：
```html
<button class="filter-btn" data-filter="my-filter">
    <span class="filter-icon">✨</span>
    <span class="filter-name">自定义</span>
</button>
```

3. **JavaScript 自动支持**，无需额外代码！

### 滤镜参数调整

在 `style.css` 中修改滤镜参数：

```css
.filter-blur {
    filter: blur(5px); /* 调整模糊强度 */
}

.filter-high-contrast {
    filter: contrast(200%); /* 调整对比度强度 */
}
```

## 🎨 设计理念

### KISS 原则
- 极简的用户界面
- 直观的操作流程
- 零学习成本

### SOLID 原则应用
- **单一职责**: 每个方法专注单一功能
- **开闭原则**: 易于扩展新滤镜类型
- **依赖倒置**: 基于 DOM 接口编程

### 性能优化
- 纯 CSS 滤镜，GPU 加速
- 事件委托减少监听器
- 智能内存管理

## 📊 浏览器兼容性

| 功能 | Chrome | Firefox | Safari | Edge |
|------|--------|---------|--------|------|
| 文件上传 | ✅ | ✅ | ✅ | ✅ |
| CSS Filter | ✅ | ✅ | ✅ | ✅ |
| 拖拽上传 | ✅ | ✅ | ✅ | ✅ |

- **推荐**: Chrome 88+, Firefox 85+, Safari 14+
- **最低**: 支持现代 ES6+ 特性的浏览器

## 🐛 常见问题

**Q: 图片无法上传？**
A: 检查文件格式 (仅支持 JPG/PNG) 和大小 (限制 10MB)

**Q: 滤镜效果不明显？**
A: 尝试更高质量的原图，某些滤镜在特定图片上效果更明显

**Q: 移动端操作问题？**
A: 项目已优化移动端体验，建议使用最新版移动浏览器

## 🔄 版本历史

### v1.0.0 (2024-11-06)
- ✅ 实现 MVP 所有功能
- ✅ 响应式设计
- ✅ 键盘快捷键支持
- ✅ 错误处理机制

## 📄 许可证

MIT License - 可自由使用、修改和分发

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本项目
2. 创建功能分支
3. 提交更改
4. 发起 Pull Request

---

**ImageTune** - 让图片处理变得简单而优雅 🎨