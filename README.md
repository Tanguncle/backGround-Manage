# CollabDeck · 协作工作台

基于 React 18 + Vite + Tailwind CSS 的 SaaS 协作工具，现代极简风格。

## ✨ 特性

- **OAuth 登录** — 支持 Google / GitHub 社交账户登录，未配置时自动 Mock 兜底
- **可折叠侧边栏** — 展开显示完整菜单，折叠后仅图标 + hover tooltip
- **主题系统** — 亮 / 暗 / 跟随系统三种模式，支持 5 种强调色切换
- **底部用户区** — 左侧头像下拉菜单（资料 / 设置 / 退出），右侧设置面板（主题 / 强调色 / 侧边栏）
- **6 个内容页面** — 工作台概览、项目看板、任务拖拽、日历视图、文档列表、团队成员
- **响应式** — 桌面 / 平板 / 移动端适配，移动端抽屉式侧边栏
- **路由懒加载** — 页面级 code splitting，按需加载

## 🚀 快速开始

```bash
# 安装依赖
yarn 

# 启动开发服务器（默认 http://localhost:5173）
yarn run dev

# 构建生产版本
yarn run build
```

## 🔑 OAuth 配置（可选）

未配置时自动使用 Mock 模式登录（演示用）。启用真实 OAuth：

1. 复制 `.env.example` 为 `.env`
2. 填入对应 Client ID：

```
VITE_GOOGLE_CLIENT_ID=你的 Google Client ID
VITE_GITHUB_CLIENT_ID=你的 GitHub Client ID
```

- **Google**: 在 [Google Cloud Console](https://console.cloud.google.com/apis/credentials) 创建 OAuth 2.0 凭证
- **GitHub**: 在 [GitHub Developer Settings](https://github.com/settings/developers) 创建 OAuth App，回调地址填 `http://localhost:5173/auth/github/callback`

## 📁 项目结构

```
saas-collab-app/
├── src/
│   ├── components/
│   │   ├── layout/      # AppShell, Sidebar, TopBar, UserMenu, SettingsMenu
│   │   ├── login/       # LoginPage
│   │   └── pages/       # Dashboard, Projects, Tasks, Calendar, Documents, Team
│   ├── lib/             # auth.js (OAuth), theme.js (主题工具)
│   ├── store/           # useStore.js (Zustand: 认证 + UI 状态)
│   ├── App.jsx          # 路由配置
│   ├── main.jsx         # 入口
│   └── index.css        # Tailwind + 自定义样式
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 🎨 设计令牌

| Token | Value                 |
| ----- | --------------------- |
| 主色  | Indigo 600`#4f46e5` |
| 字体  | Inter                 |
| 圆角  | 6/8/12/16px           |
| 阴影  | soft / card / pop     |

---

Built with ❤️ using React + Vite + Tailwind CSS
