# 裁了吗 - 项目技术文档

## 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 后端框架 | GoFrame | v2.10 |
| 前端框架 | Next.js (App Router) | 16.2 |
| 样式方案 | Tailwind CSS | v4 |
| 数据库 | PostgreSQL | 17.x |
| 语言 | Go / TypeScript | 1.24 / 5.x |

## 项目结构

```
cailema/
├── main.go                  # 入口，引入 pgsql 驱动
├── go.mod
├── manifest/
│   ├── config/config.yaml   # 服务配置（端口、数据库、JWT 密钥）
│   └── sql/create.sql       # 建表脚本
├── api/                     # API 定义层（请求/响应结构体）
│   ├── auth/v1/             # register, login, profile
│   ├── post/v1/             # create, list, detail, hot, react
│   ├── comment/v1/          # create, list
│   └── calculator/v1/       # calc
├── internal/
│   ├── cmd/cmd.go           # 路由注册 + 中间件
│   ├── controller/          # 控制器（参数绑定、调用 service）
│   ├── service/             # 业务逻辑
│   │   ├── auth/            # 注册、登录、token 管理
│   │   ├── post/            # 帖子 CRUD、反应
│   │   ├── calculator/      # 赔偿计算
│   │   └── middleware/      # Auth 中间件
│   ├── dao/                 # 数据访问对象（GoFrame 生成）
│   └── model/               # DO / Entity
├── web/                     # Next.js 前端
│   └── src/
│       ├── app/             # 页面路由
│       ├── components/      # Nav, AuthModal, CreatePostModal
│       └── lib/             # api.ts, auth-context.tsx
└── docs/                    # 文档
```

## 后端架构

采用 GoFrame 标准分层：api（接口定义）-> controller（请求处理）-> service（业务逻辑）-> dao（数据访问）。

### 路由设计

所有接口统一 `/api` 前缀，启用 CORS 中间件。

公开接口:
- POST /api/auth/register - 用户注册
- POST /api/auth/login - 用户登录
- GET /api/post/list - 帖子列表（分页、分类筛选）
- GET /api/post/detail - 帖子详情
- GET /api/post/hot - 热门帖子
- GET /api/comment/list - 评论列表
- POST /api/calculator/calc - 赔偿计算

需认证接口（Auth 中间件）:
- GET /api/auth/profile - 当前用户信息
- POST /api/post/create - 发帖
- POST /api/post/react - 情绪反应（toggle）
- POST /api/comment/create - 发表评论

### 认证方案

JWT (HS256)：登录/注册成功后签发 token，载荷包含 uid 和 7 天有效期（exp），使用配置中的 `server.jwtSecret` 做 HMAC-SHA256 签名。无状态，无需服务端存储。请求通过 Authorization Header 或 token 参数携带。

密码存储: MD5("cailema:" + password)，生产环境建议升级为 bcrypt。

### 数据库设计

4 张核心表：user、post、comment、reaction。

- user: 用户基本信息，username 唯一索引
- post: 帖子，category 枚举（story/rights/emotion/offer/gossip/question），支持匿名
- comment: 评论，关联 post_id 和 author_id
- reaction: 情绪反应，UNIQUE(post_id, user_id, type) 防重复，type 枚举（hug/cheer/same/congrats/save/respect）

所有表包含 created_at / updated_at / deleted_at 字段，GoFrame ORM 自动管理时间戳和软删除。

### 赔偿计算器逻辑

- N = ceil(工作年限)
- 经济补偿 = N * 月薪 * 倍率（N=1, N+1=1, 2N=2）
- 代通知金（N+1 时）= 1 个月月薪
- 年假折算 = 未休天数 * 月薪 / 21.75 * 2

## 前端架构

Next.js App Router，所有需要交互的页面标记 "use client"。

### 状态管理

React Context（AuthProvider）管理全局登录态。提供 login / register / logout / refreshProfile 方法。Token 存储在 localStorage（key: clm_token）。

### API 层

`src/lib/api.ts` 封装 fetch，统一处理 GoFrame 响应格式 `{code, message, data}`，code !== 0 时抛出 Error。

### 组件

- Nav: 全局导航，根据登录态显示不同按钮
- AuthModal: 登录/注册弹窗
- CreatePostModal: 发帖弹窗（分类、标题、内容、匿名）

### 样式系统

Tailwind CSS v4，通过 @theme inline 注册自定义色板。全局 CSS 定义 .border-hard / .shadow-hard / .shadow-hard-sm / .btn-press 等工具类。强制 border-radius: 0。

## 环境配置

### config.yaml

```yaml
server:
  address: ":8000"
  jwtSecret: "替换为随机长字符串"   # JWT 签名密钥

database:
  default:
    link: "pgsql:{user}:{password}@tcp(127.0.0.1:5432)/cailema"
```

### 启动步骤

1. 确保 PostgreSQL 运行，执行 `manifest/sql/create.sql` 建表
2. 后端: `go run main.go`（监听 :8000）
3. 前端: `cd web && npm run dev`（监听 :3000）

## 已知限制与后续规划

- 密码哈希使用 MD5，需升级为 bcrypt
- JWT 无状态，token 到期前无法主动注销/踢人（如需可引入黑名单或 session 表）
- 无文件上传（头像、图片）
- 无搜索功能
- 无移动端适配
- 无管理后台
- 资讯和求职模块为静态数据，待接入后端
