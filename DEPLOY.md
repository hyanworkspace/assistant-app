# 部署到 GitHub 指南

由于当前环境可能存在权限限制，请按照以下步骤手动将代码推送到 GitHub：

## 方法 1: 使用命令行（推荐）

在终端中执行以下命令：

```bash
cd /Users/hyan/Devoff/augenstern/assistant-app

# 1. 初始化 git 仓库
git init

# 2. 添加所有文件
git add .

# 3. 提交代码
git commit -m "Initial commit: Aegis-Omega System foundation

- Firebase initialization and configuration
- Google Antigravity Agent architecture (Gemini 3 Pro)
- User identity system (32yo INTJ)
- Metabolic module with weight target and half-marathon countdown
- Tailwind CSS dark theme setup
- TypeScript strict mode configuration"

# 4. 添加远程仓库（使用 SSH）
git remote add origin git@github.com:hyanworkspace/assistant-app.git

# 5. 设置主分支并推送
git branch -M main
git push -u origin main
```

## 方法 2: 使用 GitHub Desktop

1. 打开 GitHub Desktop
2. 选择 "File" > "Add Local Repository"
3. 选择 `/Users/hyan/Devoff/augenstern/assistant-app`
4. 如果提示不是 git 仓库，点击 "Create a Repository"
5. 填写提交信息并提交
6. 点击 "Publish repository" 并选择 `hyanworkspace/assistant-app`

## 方法 3: 使用 GitHub CLI

如果已安装 GitHub CLI：

```bash
cd /Users/hyan/Devoff/augenstern/assistant-app
gh repo create hyanworkspace/assistant-app --public --source=. --remote=origin --push
```

## 注意事项

- 确保 `.env` 文件不会被提交（已在 `.gitignore` 中配置）
- 如果仓库已存在，可能需要先拉取：`git pull origin main --allow-unrelated-histories`
- 如果遇到权限问题，可能需要检查 macOS 的安全设置或使用 `sudo`（不推荐）

## 验证部署

部署成功后，访问：https://github.com/hyanworkspace/assistant-app
