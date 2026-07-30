# 裁了吗

被裁不丢人，重新出发很酷。

面向被裁员工的综合服务平台：社区交流、赔偿计算、法律资讯、求职服务。

## 技术栈

- 后端: GoFrame v2 + PostgreSQL + Redis
- 前端: Next.js 16 + Tailwind CSS 4
- 设计: Neo-Brutalism

## 快速启动

```bash
# 1. 建库建表
psql -U postgres -c "CREATE DATABASE cailema"
psql -U postgres -d cailema -f manifest/sql/create.sql

# 2. 启动后端 (需要 Redis 运行中)
go run main.go

# 3. 启动前端
cd web && npm install && npm run dev
```

后端 http://localhost:8000 / 前端 http://localhost:3000

## 文档

- [网站设计说明](docs/design.md)
- [项目技术文档](docs/technical.md)