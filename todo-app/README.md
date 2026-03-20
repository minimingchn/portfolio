# 待办事项应用 (Todo App)

一个全栈待办事项管理应用，展示完整的前后端开发能力。

## 技术栈

- **前端**: React + Next.js + Tailwind CSS
- **后端**: Node.js + Express
- **数据库**: SQLite (better-sqlite3)

## 功能

- ✅ 添加任务（支持分类）
- ✅ 标记完成/未完成
- ✅ 删除任务
- ✅ 筛选（全部/进行中/已完成）
- ✅ 统计面板
- ✅ 数据持久化

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动后端

```bash
npm run server
```

### 启动前端

```bash
npm run dev
```

访问 http://localhost:3000

## 部署

- 前端：Vercel
- 后端：Railway / Render

## API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/todos | 获取所有任务 |
| POST | /api/todos | 创建任务 |
| PUT | /api/todos/:id | 更新任务 |
| DELETE | /api/todos/:id | 删除任务 |
