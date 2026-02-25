# 健康资讯头条网站 - 微服务架构设计文档

**日期**: 2026-02-25  
**版本**: 1.0  
**作者**: AI 架构师

---

## 目录

1. [项目概述](#项目概述)
2. [系统架构](#系统架构)
3. [数据模型设计](#数据模型设计)
4. [API 接口设计](#api-接口设计)
5. [API 文档规范](#api-文档规范)
6. [技术栈](#技术栈)
7. [部署架构](#部署架构)

---

## 项目概述

### 项目目标
构建一个中英文双语的健康资讯头条网站，采用微服务架构，支持：
- 资讯浏览和搜索
- 用户管理和交互（收藏、评论）
- 个性化推荐
- 热点追踪
- SEO 优化
- 第三方插件集成

### 核心功能
- 资讯列表和详情页
- 中英文语言切换
- 分类浏览
- 全文搜索
- 用户注册/登录
- 收藏和评论
- 个性化推荐
- 热点文章
- SEO 优化
- 插件管理

---

## 系统架构

### 整体架构图

```mermaid
graph TB
    Client[前端 Next.js] --> API_Gateway[API 网关]
    
    API_Gateway --> Content_Service[内容服务]
    API_Gateway --> User_Service[用户服务]
    API_Gateway --> Search_Service[搜索服务]
    API_Gateway --> Recommendation_Service[推荐服务]
    
    Content_Service --> MySQL[(MySQL 主库)]
    User_Service --> MySQL
    Search_Service --> Redis[(Redis 缓存)]
    Recommendation_Service --> Redis
    
    Content_Service --> Redis
    User_Service --> Redis
    Search_Service --> MySQL
    Recommendation_Service --> MySQL
```

### 服务划分

| 服务名称 | 端口 | 职责 |
|---------|------|------|
| API Gateway | 5000 | 路由、认证、限流、日志 |
| Content Service | 5001 | 文章、分类、数据源管理 |
| User Service | 5002 | 用户、收藏、评论、个人资料 |
| Search Service | 5003 | 全文搜索、搜索建议 |
| Recommendation Service | 5004 | 个性化推荐、热点计算 |

---

## 数据模型设计

### 数据库表清单

1. **users** - 用户表
2. **user_profiles** - 用户信息关联表
3. **system_config** - 系统配置表
4. **data_sources** - 采集源数据表
5. **articles** - 资讯文章表
6. **categories** - 分类表
7. **user_insights** - 用户洞察表
8. **analytics** - 统计表
9. **favorites** - 收藏表
10. **comments** - 评论表
11. **hot_articles** - 热点文章表
12. **recommendations** - 推荐文章表
13. **recommendation_rules** - 推荐规则表
14. **user_behaviors** - 用户行为表
15. **article_similarities** - 文章相似度表
16. **hot_rules** - 热点计算规则表
17. **seo_config** - SEO 配置表
18. **site_settings** - 网站配置表
19. **plugins** - 插件管理表
20. **plugin_codes** - 插件代码表
21. **navigation** - 导航菜单表
22. **redirects** - 重定向规则表

### 核心表结构

#### users（用户表）
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### user_profiles（用户信息关联表）
```sql
CREATE TABLE user_profiles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    full_name VARCHAR(100),
    avatar VARCHAR(255),
    bio TEXT,
    preferences JSON,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

#### articles（资讯文章表）
```sql
CREATE TABLE articles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title_en VARCHAR(200) NOT NULL,
    title_zh VARCHAR(200) NOT NULL,
    content_en TEXT NOT NULL,
    content_zh TEXT NOT NULL,
    summary_en VARCHAR(500),
    summary_zh VARCHAR(500),
    category_id INT,
    source_id INT,
    cover_image VARCHAR(255),
    author VARCHAR(100),
    original_url VARCHAR(255),
    publish_date TIMESTAMP,
    view_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    share_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (source_id) REFERENCES data_sources(id)
);
```

---

## API 接口设计

### API 网关路由

```
/api/v1/
├── content/          # 内容服务
├── user/             # 用户服务
├── search/           # 搜索服务
└── recommendation/   # 推荐服务
```

### 内容服务 API

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/v1/content/articles | 获取文章列表 |
| GET | /api/v1/content/articles/:id | 获取文章详情 |
| GET | /api/v1/content/articles/:id/related | 获取相关文章 |
| GET | /api/v1/content/categories | 获取分类列表 |
| GET | /api/v1/content/categories/:id/articles | 获取分类下的文章 |
| POST | /api/v1/content/articles/:id/view | 记录文章浏览 |
| POST | /api/v1/content/articles/:id/like | 点赞文章 |
| POST | /api/v1/content/articles/:id/share | 分享文章 |
| GET | /api/v1/content/hot | 获取热点文章 |

### 用户服务 API

| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /api/v1/user/auth/register | 用户注册 |
| POST | /api/v1/user/auth/login | 用户登录 |
| POST | /api/v1/user/auth/logout | 用户登出 |
| GET | /api/v1/user/profile | 获取用户信息 |
| PUT | /api/v1/user/profile | 更新用户信息 |
| GET | /api/v1/user/favorites | 获取收藏列表 |
| POST | /api/v1/user/favorites | 添加收藏 |
| DELETE | /api/v1/user/favorites/:id | 取消收藏 |
| GET | /api/v1/user/articles/:id/comments | 获取文章评论 |
| POST | /api/v1/user/articles/:id/comments | 发表评论 |
| DELETE | /api/v1/user/comments/:id | 删除评论 |

### 搜索服务 API

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/v1/search/articles | 搜索文章 |
| GET | /api/v1/search/suggestions | 搜索建议 |

### 推荐服务 API

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/v1/recommendation/personal | 获取个性化推荐 |
| GET | /api/v1/recommendation/trending | 获取趋势推荐 |
| GET | /api/v1/recommendation/editorial | 获取编辑推荐 |

---

## API 文档规范

### 文档访问地址

- **Swagger UI**: `/api/docs`
- **Redoc**: `/api/redoc`
- **OpenAPI JSON**: `/api/openapi.json`

### OpenAPI 3.0 规范

文档采用 OpenAPI 3.0 格式编写，包含：
- 完整的接口描述
- 请求/响应示例
- 数据模型定义
- 认证说明
- 错误码定义

### 响应格式规范

**成功响应：**
```json
{
  "success": true,
  "data": {},
  "message": "操作成功"
}
```

**错误响应：**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "错误描述"
  }
}
```

---

## 技术栈

### 前端
- Next.js 16+
- TypeScript
- Tailwind CSS
- React Query (数据获取)
- Zustand (状态管理)

### 后端
- Python 3.11+
- Flask
- SQLAlchemy
- Flask-JWT-Extended (认证)
- Flask-Swagger-UI / Flask-RESTX (API 文档)

### 数据存储
- MySQL 8.0+
- Redis 7.0+

### 基础设施
- Docker / Docker Compose
- Nginx (反向代理)

---

## 部署架构

### Docker Compose 服务

```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: health_news
    volumes:
      - mysql-data:/var/lib/mysql
    ports:
      - "3306:3306"

  redis:
    image: redis:7.0-alpine
    volumes:
      - redis-data:/data
    ports:
      - "6379:6379"

  api-gateway:
    build: ./services/api-gateway
    ports:
      - "5000:5000"
    depends_on:
      - mysql
      - redis

  content-service:
    build: ./services/content-service
    ports:
      - "5001:5001"
    depends_on:
      - mysql
      - redis

  user-service:
    build: ./services/user-service
    ports:
      - "5002:5002"
    depends_on:
      - mysql
      - redis

  search-service:
    build: ./services/search-service
    ports:
      - "5003:5003"
    depends_on:
      - mysql
      - redis

  recommendation-service:
    build: ./services/recommendation-service
    ports:
      - "5004:5004"
    depends_on:
      - mysql
      - redis

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - api-gateway

volumes:
  mysql-data:
  redis-data:
```

---

## 项目目录结构

```
xoffen/
├── docs/
│   └── plans/
│       └── 2026-02-25-health-news-design.md
├── frontend/                 # Next.js 前端
├── services/
│   ├── api-gateway/         # API 网关
│   ├── content-service/     # 内容服务
│   ├── user-service/        # 用户服务
│   ├── search-service/      # 搜索服务
│   └── recommendation-service/  # 推荐服务
├── docker-compose.yml
└── README.md
```

---

**设计文档已完成！** 接下来将进入实现计划阶段。
