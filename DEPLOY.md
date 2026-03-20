# 🚀 部署指南

## 快速部署到 Vercel

### 方法一：Vercel CLI（推荐）

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署个人网站
cd personal-website
vercel

# 4. 部署 JSON 工具
cd ../json-tool
vercel

# 5. 部署 Todo 应用前端
cd ../todo-app
vercel
```

### 方法二：GitHub + Vercel

1. **创建 GitHub 仓库**
```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: portfolio projects"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. **在 Vercel 导入**
   - 访问 https://vercel.com/new
   - 点击 "Import Git Repository"
   - 选择你的仓库
   - 设置 Root Directory（例如 `personal-website`）
   - 点击 Deploy

---

## 部署到 Railway（后端）

### Todo App 后端部署

1. 访问 https://railway.app
2. 点击 "New Project"
3. 选择 "Deploy from GitHub repo"
4. 选择你的仓库
5. 设置 Root Directory 为 `todo-app`
6. 添加启动命令：`npm run server`
7. 点击 Deploy

---

## 自定义域名（可选）

在 Vercel 项目设置中：
1. 进入 Settings → Domains
2. 添加你的域名
3. 按提示配置 DNS

---

## 检查部署状态

部署完成后，你会获得类似以下的链接：
- 个人网站：https://your-site.vercel.app
- JSON 工具：https://json-tool.vercel.app
- Todo 应用：https://todo-app.vercel.app

---

## 常见问题

**Q: 部署失败怎么办？**
A: 检查构建日志，通常是依赖问题或配置错误

**Q: 如何更新已部署的项目？**
A: 推送代码到 GitHub 后，Vercel 会自动重新部署

**Q: 需要配置环境变量吗？**
A: 这些演示项目不需要，但生产环境建议配置

---

**祝部署顺利！** 🎉
