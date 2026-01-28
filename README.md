# Aegis-Omega (AO) System

**Version:** 2026.1.0  
**Target User:** 32yo INTJ, Applied Mathematician, Quant Trader

A unified AI OS that bridges physical health, cognitive research, and relationship management. Functions as an "Executive Agent" utilizing Gemini 3 Pro.

## 🚀 快速开始（新电脑设置）

### 方法 1: 使用自动设置脚本（推荐）

```bash
# 克隆仓库
git clone git@github.com:hyanworkspace/assistant-app.git
cd assistant-app

# 运行设置脚本
chmod +x setup.sh
./setup.sh

# 编辑环境变量
nano .env  # 或使用你喜欢的编辑器

# 启动开发服务器
npm run dev
```

### 方法 2: 手动设置

```bash
# 1. 克隆仓库
git clone git@github.com:hyanworkspace/assistant-app.git
cd assistant-app

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填入你的 API 密钥

# 4. 启动开发服务器
npm run dev
```

## 📋 环境要求

- **Node.js**: >=20.19.0 或 >=22.12.0
- **npm**: 最新版本
- **Git**: 用于版本控制

## 🔑 环境变量配置

复制 `.env.example` 到 `.env` 并填入以下信息：

```bash
cp .env.example .env
```

### 必需的环境变量：

- **Firebase 配置**（从 Firebase Console 获取）:
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`

- **Google Gemini API**（从 Google AI Studio 获取）:
  - `VITE_GEMINI_API_KEY`

## 🛠️ 开发命令

```bash
# 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint
```

## 📦 Tech Stack

- **AI**: Gemini 3 Pro (via Google Antigravity SDK)
- **Frontend**: React + TypeScript + Tailwind CSS (Dark Mode, High Density)
- **Backend**: Firebase (Auth, Firestore, Cloud Functions)
- **Charts**: Recharts (for health/trading trends)

## 🏗️ 项目架构

### Core Modules

1. **Metabolic** (The Bio-Engine)
   - Weight target: 50kg
   - Half Marathon: Sub-2h (Dec 2026)
   - Required pace: 10.55 km/h (5'41"/km)

2. **Chronos** (The Work-Life Governor)
   - Quantitative Trading (EU Gas/Power)
   - Network Sociology research
   - Lyre Harp practice

3. **Synergy** (The Relationship Layer)
   - Shared Mapbox integration
   - Friday Protocol (Cheat Day at 18:00)

4. **Nexus** (The Brain)
   - Socratic dialogue for research
   - LaTeX support for trading formulas
   - Music theory for Lyre Harp

### 项目结构

```
src/
├── config/
│   ├── firebase.ts          # Firebase initialization
│   └── antigravity.ts       # Antigravity Agent (Gemini 3 Pro)
├── contexts/
│   └── UserContext.tsx      # User identity & profile context
├── modules/
│   └── Metabolic/
│       ├── MetabolicDashboard.tsx
│       └── index.ts
├── types/
│   └── user.ts              # User profile types
└── utils/
    └── metabolic.ts         # Metabolic calculations
```

## 📐 数学模型

Half Marathon Pace Calculation:

$$v_{required} = \frac{21.0975\text{ km}}{2\text{ h}} \approx 10.55\text{ km/h} \text{ (5'41"/km)}$$

## 🔄 部署到 GitHub

### 首次推送

```bash
# 初始化 git（如果还没有）
git init

# 添加所有文件
git add .

# 提交代码
git commit -m "Initial commit"

# 添加远程仓库（使用 SSH）
git remote add origin git@github.com:hyanworkspace/assistant-app.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 后续更新

```bash
git add .
git commit -m "Your commit message"
git push
```

## 🐛 故障排除

### Node.js 版本问题

如果遇到 Node.js 版本警告，请升级到 >=20.19.0 或 >=22.12.0：

```bash
# 使用 nvm（推荐）
nvm install 22.12.0
nvm use 22.12.0
```

### 依赖安装失败

```bash
# 清除缓存并重新安装
rm -rf node_modules package-lock.json
npm install
```

### 环境变量未生效

- 确保 `.env` 文件在项目根目录
- 重启开发服务器（`npm run dev`）
- 检查变量名是否正确（必须以 `VITE_` 开头）

### Tailwind CSS 样式未生效

```bash
# 确保 PostCSS 配置正确
# 检查 postcss.config.js 和 tailwind.config.js 是否存在
```

## 📚 相关文档

- [MASTER_PLAN.md](./MASTER_PLAN.md) - 项目总体规划
- [Firebase 文档](https://firebase.google.com/docs)
- [Gemini API 文档](https://ai.google.dev/docs)

## 📝 License

Private project for personal use.
