# Vue 3 Windows 11 Web Clone

这是一个基于 Vue 3 和 Vite 构建的 Windows 11 网页版复刻项目。它旨在在浏览器中提供逼真的 Windows 11 桌面体验，包括开始菜单、任务栏、设置应用以及窗口管理功能。

## ✨ 功能特点

*   **逼真的 UI 设计**：深度还原 Windows 11 的视觉风格，包括 Mica 材质效果、圆角窗口、阴影和动画。
*   **完整的窗口管理**：
    *   支持窗口的拖拽移动。
    *   支持窗口的缩放（边缘和角落拖拽）。
    *   支持最小化、最大化和关闭操作。
    *   支持多窗口层级管理（点击置顶）。
*   **核心组件**：
    *   **桌面**：支持桌面图标排列，右键菜单（开发中）。
    *   **任务栏**：包含开始按钮、居中应用图标、系统托盘（时间、日期）。
    *   **开始菜单**：包含已固定应用、推荐项目、搜索栏和用户个人资料。
*   **内置应用**：
    *   **设置 (Settings)**：包含系统、个性化、账户、Windows 更新等静态页面，支持侧边栏导航。
    *   **Microsoft Edge**：内嵌浏览器体验（使用 iframe）。
    *   **计算器**、**记事本**、**VS Code**、**文件资源管理器**（UI 框架已就绪）。
*   **本地化**：系统界面已全面汉化。

## 🛠️ 技术栈

本项目采用现代前端技术栈构建：

*   **核心框架**: [Vue 3](https://vuejs.org/) (Composition API)
*   **构建工具**: [Vite](https://vitejs.dev/)
*   **状态管理**: [Pinia](https://pinia.vuejs.org/)
*   **CSS 预处理**: [Sass](https://sass-lang.com/) (SCSS)
*   **工具库**: [VueUse](https://vueuse.org/) (用于拖拽等交互逻辑)

## 🚀 快速开始

### 环境要求

*   Node.js (推荐 v16+)
*   npm 或 yarn

### 安装步骤

1.  **克隆项目**
    ```bash
    git clone <repository-url>
    cd win11
    ```

2.  **安装依赖**
    ```bash
    npm install
    ```

3.  **启动开发服务器**
    ```bash
    npm run dev
    ```
    启动后，访问终端显示的本地地址（通常是 `http://localhost:5173`）即可体验。

## 📦 部署教程

本项目可以部署到任何支持静态网站托管的服务上（如 GitHub Pages, Vercel, Netlify, Nginx 等）。

### 构建生产版本

运行以下命令进行构建：

```bash
npm run build
```

构建完成后，会在项目根目录下生成一个 `dist` 文件夹。该文件夹包含了所有静态资源（HTML, CSS, JS, Assets）。

### 部署到 Nginx

1.  将 `dist` 文件夹中的内容上传到 Nginx 服务器的网站根目录（例如 `/usr/share/nginx/html`）。
2.  配置 Nginx (通常不需要特殊配置，默认静态文件服务即可)。

### 部署到 GitHub Pages

1.  将代码推送到 GitHub 仓库。
2.  在 `vite.config.js` 中设置 `base` 路径（如果不是部署在根域名下）：
    ```javascript
    export default defineConfig({
      base: '/repo-name/', // 替换为你的仓库名
      // ...
    })
    ```
3.  使用 GitHub Actions 自动构建部署，或手动将 `dist` 文件夹推送到 `gh-pages` 分支。

## 📂 目录结构

```
src/
├── assets/          # 静态资源（图标、壁纸）
├── components/      # Vue 组件
│   ├── apps/        # 各个应用程序组件 (Settings, Calculator, etc.)
│   ├── desktop/     # 桌面组件
│   ├── start/       # 开始菜单组件
│   ├── system/      # 系统级组件 (BootScreen)
│   ├── taskbar/     # 任务栏组件
│   └── window/      # 窗口外壳组件 (WindowItem)
├── store/           # Pinia 状态管理 (windows.js)
├── styles/          # 全局样式 (main.scss)
├── utils/           # 工具函数
├── App.vue          # 根组件
└── main.js          # 入口文件
```

---
*注意：本项目仅供学习和演示使用，并非真实的操作系统。*
