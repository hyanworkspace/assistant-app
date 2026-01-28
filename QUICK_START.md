# 🚀 快速开始指南

## 在新电脑上设置（3 步）

```bash
# 1. 克隆仓库
git clone git@github.com:hyanworkspace/assistant-app.git
cd assistant-app

# 2. 运行设置脚本
./setup.sh

# 3. 编辑 .env 文件，填入 API 密钥后启动
npm run dev
```

## 常用命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run preview  # 预览生产构建
npm run lint     # 代码检查
```

## 环境变量

复制 `.env.example` 到 `.env` 并填入：
- Firebase 配置（6 个变量）
- `VITE_GEMINI_API_KEY`

## 项目结构

```
src/
├── config/        # Firebase & Antigravity Agent
├── contexts/      # React Contexts
├── modules/       # 功能模块（Metabolic, Chronos, Synergy, Nexus）
├── types/         # TypeScript 类型定义
└── utils/         # 工具函数
```

## 开发流程

1. 创建功能分支：`git checkout -b feature/your-feature`
2. 开发并测试：`npm run dev`
3. 提交代码：`git add . && git commit -m "message"`
4. 推送到 GitHub：`git push`

## 需要帮助？

查看 [README.md](./README.md) 获取完整文档。
