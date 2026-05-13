# 场景地编快速搭建与智能编辑平台

## 🛠 技术栈
- Frontend: React + TypeScript + Ant Design + Tailwind CSS + Canvas
- Backend: Node.js + Express + TypeScript + Mongoose
- Database: MongoDB

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在根目录执行：`docker compose up --build`
3. 等待容器启动完成...

## 🔗 服务地址 (Services)
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- Database: localhost:27017 (MongoDB)

## 🧪 测试账号
- Admin: admin / 123456

## 🧪 测试说明
- 系统已预置智能编辑功能：
  - **自动路网生成**: 放置“道路”瓦片时，系统会自动检测并提示连接状态。
  - **逻辑合法性检测**: 放置“木门”时，系统会实时检测其是否位于“墙体”之上，若不符合逻辑将弹出 UI 提示。
- 使用侧边栏工具切换绘制、擦除和放置物体模式。

---

## 🐳 Docker 镜像源配置 (Docker Registry Configuration)

### 推荐配置（基于实际项目验证）

#### 1. Docker 镜像源
使用官方 Docker Hub 镜像。

#### 2. npm 依赖源
使用淘宝镜像以加速构建。

#### 3. 前端构建加速
在容器内使用 `npm ci` 代替 `npm install`。
