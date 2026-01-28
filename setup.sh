#!/bin/bash

# Aegis-Omega System 快速设置脚本
# 在新电脑上运行此脚本快速配置开发环境

set -e

echo "🚀 Aegis-Omega System 快速设置"
echo "================================"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未检测到 Node.js，请先安装 Node.js (>=20.19.0 或 >=22.12.0)"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1,2)
echo "✅ Node.js 版本: $(node -v)"

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ 未检测到 npm"
    exit 1
fi

echo "✅ npm 版本: $(npm -v)"
echo ""

# 安装依赖
echo "📦 安装项目依赖..."
npm install

echo ""
echo "📝 配置环境变量..."

# 检查 .env 文件是否存在
if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✅ 已创建 .env 文件（从 .env.example）"
        echo "⚠️  请编辑 .env 文件，填入你的 Firebase 和 Gemini API 密钥"
    else
        echo "⚠️  未找到 .env.example 文件"
    fi
else
    echo "✅ .env 文件已存在"
fi

echo ""
echo "🔍 验证项目结构..."
if [ -d "src" ] && [ -f "package.json" ]; then
    echo "✅ 项目结构完整"
else
    echo "❌ 项目结构不完整"
    exit 1
fi

echo ""
echo "✅ 设置完成！"
echo ""
echo "下一步："
echo "1. 编辑 .env 文件，填入你的 API 密钥"
echo "2. 运行 'npm run dev' 启动开发服务器"
echo "3. 运行 'npm run build' 构建生产版本"
echo ""
echo "📚 更多信息请查看 README.md"
