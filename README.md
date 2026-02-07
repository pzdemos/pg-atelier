# PG Atelier（跨平台 PostgreSQL 管理工具）

> React + Vite + Tailwind（前端）/ Express + TypeScript + pg（后端）。支持连接管理、SQL 控制台、对象浏览、历史记录，以及 AI 中文→SQL 的占位接口。

## 目录结构
- `frontend/` 前端应用（PWA 友好，React Router + Zustand 状态）。
- `backend/` 后端 API（Express + pg，包含连接测试、查询、模式浏览、AI 占位）。
- `package.json` 根工作区脚本。

## 快速开始
```bash
# 安装依赖（需要 Node 18+）
npm install

# 启动后端（默认 4000 端口）
npm run dev:backend

# 启动前端（默认 5173 端口，需在 vite.config 中配置代理或手动设置 API 基址）
npm run dev:frontend
```

> 注意：前端目前将 API baseURL 设为 `/api`，请在开发代理中将其转发到 `http://localhost:4000`，或在 `frontend/src/services/api.ts` 调整 baseURL。

## 已实现功能（原型）
- 连接管理：表单录入、连接测试（后端连 pg 实测）、本地列表展示。
- SQL 控制台：编辑执行、结果表、历史记录收集、AI 解释/优化按钮（后端占位返回）。
- 数据库对象浏览：按 schema -> table 层级展示（使用 pg_catalog 查询）。
- AI 接口：`/ai/sql|explain|optimize` 均为占位，方便后续接入 LLM。

## 待办/下一步
1. 前端
   - 接入真实会话/连接配置的持久化（安全存储，加密）。
   - 增强移动端布局：底部 Tab、折叠菜单、表格横滑。
   - 表结构管理、表单插入、表格内联编辑、批量删除带二次确认与 SQL 预览。
   - 危险 SQL 静态检查提示（无 WHERE 的 UPDATE/DELETE、DROP/ TRUNCATE）。
   - AI 提示上下文：传递 schema 片段、时间范围、行数限制。

2. 后端
   - Session/connection 管理：接收前端连接配置，颁发 sessionId（短期令牌），避免密码长期留存。
   - 只读模式强制校验；审计日志记录（SQL 摘要、耗时、行数）。
   - 长查询取消、超时控制、连接池隔离。
   - AI 提供者接入（OpenAI/自建），加入提示词模板与危险语句过滤。
   - 导出 DDL、索引管理、视图/函数/触发器/序列 CRUD。

## 设计提示（供实现参考）
- 视觉：中性灰 + 点缀蓝，参考阿里云 ECS 控制台，保持留白、线性图标、克制阴影。
- 交互：
  - 顶栏 AI 中文输入 → 生成 SQL，执行前可编辑、展示警告。
  - 控制台支持格式化、片段执行、执行计划、历史收藏。
  - 表格：分页、导出 CSV、批量操作需二次确认。
- 性能：大表分页/游标、查询超时、WebSocket 推送进度、AI 请求缓存。

## 环境变量
在 `backend/.env` 中添加：
```
PORT=4000
```
（连接信息由请求体传入；可在此扩展 OpenAI Key 等配置。）

## 许可
MIT
