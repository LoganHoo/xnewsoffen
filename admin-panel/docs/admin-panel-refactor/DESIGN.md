# DESIGN - 架构设计文档

## 系统架构图

```mermaid
graph TB
    subgraph "用户层"
        U1[记者/内容编辑]
        U2[站长/运营人员]
    end

    subgraph "Docker Compose 容器"
        subgraph "Strapi Admin"
            S1[Strapi 5]
            S2[Content Manager]
            S3[AI Service]
        end

        subgraph "Next.js Admin"
            N1[Next.js 15]
            N2[Dashboard]
            N3[User Management]
            N4[Data Analytics]
        end

        subgraph "数据层"
            M1[MySQL]
            R1[Redis]
        end

        subgraph "外部服务"
            A1[DeepSeek AI]
            E1[现有展示站点]
        end
    end

    U1 --> S1
    U2 --> N1
    S1 --> M1
    S1 --> R1
    N1 --> M1
    N1 --> R1
    S3 --> A1
    N1 --> E1
```

## 数据库设计

### Strapi 数据模型

#### Article (文章)
```typescript
interface Article {
  id: number;
  title: string;
  content: string;
  summary: string; // AI 生成
  tags: string[]; // AI 生成
  seo_keywords: string[]; // AI 生成
  english_version: string; // AI 生成
  status: 'draft' | 'published' | 'archived';
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy: User;
  category: Category;
  coverImage: Media;
}
```

#### Category (分类)
```typescript
interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  parent?: Category;
  articles: Article[];
}
```

#### User (用户)
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  role: 'editor' | 'admin' | 'author';
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}
```

#### Media (媒体)
```typescript
interface Media {
  id: number;
  name: string;
  url: string;
  mime: string;
  size: number;
  width?: number;
  height?: number;
  createdAt: Date;
}
```

### Next.js Admin 数据模型

#### DashboardStats (看板统计)
```typescript
interface DashboardStats {
  totalArticles: number;
  publishedArticles: number;
  totalUsers: number;
  activeUsers: number;
  totalComments: number;
  aiProcessingCount: number;
  todayViews: number;
  weekViews: number;
}
```

#### UserRecord (用户记录)
```typescript
interface UserRecord {
  id: string;
  username: string;
  email: string;
  role: string;
  status: string;
  lastLogin: Date;
  createdAt: Date;
}
```

#### Comment (评论)
```typescript
interface Comment {
  id: string;
  content: string;
  articleId: string;
  userId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}
```

## API 契约设计

### Strapi API

#### 文章相关
```
GET    /api/articles              # 获取文章列表
GET    /api/articles/:id          # 获取文章详情
POST   /api/articles              # 创建文章
PUT    /api/articles/:id          # 更新文章
DELETE /api/articles/:id          # 删除文章
POST   /api/articles/:id/publish  # 发布文章
POST   /api/articles/:id/ai-process # 触发 AI 处理
```

#### 分类相关
```
GET    /api/categories            # 获取分类列表
GET    /api/categories/:id        # 获取分类详情
POST   /api/categories            # 创建分类
PUT    /api/categories/:id        # 更新分类
DELETE /api/categories/:id        # 删除分类
```

#### 用户相关
```
GET    /api/users                 # 获取用户列表
GET    /api/users/:id             # 获取用户详情
POST   /api/users                 # 创建用户
PUT    /api/users/:id             # 更新用户
DELETE /api/users/:id             # 删除用户
```

### Next.js Admin API

#### 看板相关
```
GET    /api/dashboard/stats       # 获取统计数据
GET    /api/dashboard/charts      # 获取图表数据
GET    /api/dashboard/kanban      # 获取看板数据
```

#### 用户管理
```
GET    /api/users                 # 获取用户列表
GET    /api/users/:id             # 获取用户详情
PUT    /api/users/:id             # 更新用户
DELETE /api/users/:id             # 删除用户
PUT    /api/users/:id/status      # 更新用户状态
```

#### 评论管理
```
GET    /api/comments              # 获取评论列表
PUT    /api/comments/:id/approve  # 审核通过
PUT    /api/comments/:id/reject   # 审核拒绝
DELETE /api/comments/:id          # 删除评论
```

#### AI 监控
```
GET    /api/ai/status             # 获取 AI 状态
GET    /api/ai/logs               # 获取 AI 处理日志
POST   /api/ai/restart            # 重启 AI 服务
```

## 组件架构设计

### Strapi Admin 组件

#### Content Editor
```
src/admin/src/components/ContentEditor/
├── index.tsx
├── RichTextEditor.tsx
├── MediaUploader.tsx
├── TagSelector.tsx
└── AIPreview.tsx
```

#### AI Service
```
src/api/article/services/
├── ai.ts
├── content.ts
└── seo.ts
```

### Next.js Admin 组件

#### Layout
```
app/
├── layout.tsx
├── admin/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── dashboard/
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── StatsCard.tsx
│   │       ├── ChartCard.tsx
│   │       └── KanbanBoard.tsx
│   ├── users/
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── UserTable.tsx
│   │       └── UserDialog.tsx
│   ├── comments/
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── CommentList.tsx
│   │       └── CommentActions.tsx
│   └── ai/
│       ├── page.tsx
│       └── components/
│           ├── AIStatus.tsx
│           └── AILogs.tsx
└── components/
    ├── Sidebar.tsx
    ├── Header.tsx
    └── ThemeProvider.tsx
```

## AI 集成设计

### AI Service 架构
```typescript
// src/api/article/services/ai.ts
export default {
  async processArticle(article: Article) {
    const prompt = this.buildPrompt(article);
    const response = await this.callDeepSeek(prompt);
    return this.parseResponse(response);
  },

  buildPrompt(article: Article) {
    return `
      ${this.getSystemPrompt()}

      原始文章标题: ${article.title}
      原始文章内容: ${article.content}

      请生成以下内容:
      1. 摘要 (summary)
      2. 标签 (tags)
      3. SEO 关键词 (seo_keywords)
      4. 英文版本 (english_version)
    `;
  },

  async callDeepSeek(prompt: string) {
    const response = await axios.post(
      process.env.AI_ENDPOINT,
      {
        model: process.env.AI_MODEL,
        prompt: prompt,
        stream: false
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  },

  parseResponse(response: any) {
    // 解析 AI 返回的 JSON 数据
    return JSON.parse(response.response);
  }
};
```

### Lifecycle Hooks
```typescript
// src/api/article/content-types/article/lifecycles.ts
export default {
  async beforeCreate(event) {
    const { data } = event.params;
    if (data.content && data.auto_ai_process) {
      const aiResult = await strapi.service('api::article.ai').processArticle(data);
      data.summary = aiResult.summary;
      data.tags = aiResult.tags;
      data.seo_keywords = aiResult.keywords;
      data.english_version = aiResult.en_content;
    }
  },

  async beforeUpdate(event) {
    const { data, where } = event.params;
    if (data.content && data.auto_ai_process) {
      const article = await strapi.entityService.findOne(
        'api::article.article',
        where.id
      );
      const updatedArticle = { ...article, ...data };
      const aiResult = await strapi.service('api::article.ai').processArticle(updatedArticle);
      data.summary = aiResult.summary;
      data.tags = aiResult.tags;
      data.seo_keywords = aiResult.keywords;
      data.english_version = aiResult.en_content;
    }
  }
};
```

## Docker Compose 配置

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: strapi_mysql
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}
      MYSQL_DATABASE: ${DB_NAME}
      MYSQL_USER: ${DB_USER}
      MYSQL_PASSWORD: ${DB_PASSWORD}
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    networks:
      - app_network

  redis:
    image: redis:7-alpine
    container_name: strapi_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - app_network

  strapi:
    build:
      context: ./strapi
      dockerfile: Dockerfile
    container_name: strapi_admin
    environment:
      DATABASE_CLIENT: mysql
      DATABASE_HOST: mysql
      DATABASE_PORT: 3306
      DATABASE_NAME: ${DB_NAME}
      DATABASE_USERNAME: ${DB_USER}
      DATABASE_PASSWORD: ${DB_PASSWORD}
      NODE_ENV: production
      AI_ENDPOINT: ${AI_ENDPOINT}
      AI_MODEL: ${AI_MODEL}
    ports:
      - "1337:1337"
    depends_on:
      - mysql
      - redis
    volumes:
      - ./strapi:/srv/app
    networks:
      - app_network

  nextjs:
    build:
      context: ./nextjs-admin
      dockerfile: Dockerfile
    container_name: nextjs_admin
    environment:
      NEXT_PUBLIC_STRAPI_URL: http://strapi:1337
      REDIS_HOST: redis
      REDIS_PORT: 6379
    ports:
      - "3000:3000"
    depends_on:
      - strapi
      - redis
    networks:
      - app_network

  nginx:
    image: nginx:alpine
    container_name: nginx_proxy
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - strapi
      - nextjs
    networks:
      - app_network

volumes:
  mysql_data:
  redis_data:

networks:
  app_network:
    driver: bridge
```

## 异常降级方案

### AI 服务不可用
- **降级策略**: 使用原始内容，不进行 AI 处理
- **实现**: 添加 `ai_enabled` 标志，失败时跳过 AI 处理
- **告警**: 发送通知给管理员

### 数据库连接失败
- **降级策略**: 使用 Redis 缓存数据
- **实现**: 实现读写分离，主库失败时切换到从库
- **告警**: 监控数据库连接状态

### API 响应超时
- **降级策略**: 返回缓存数据或默认数据
- **实现**: 设置超时时间，超时后返回缓存
- **告警**: 记录超时日志

## 性能优化策略

### 数据库优化
- 索引优化: 为常用查询字段添加索引
- 查询优化: 使用分页、避免 N+1 查询
- 连接池: 配置合适的连接池大小

### 缓存策略
- Redis 缓存: 缓存热点数据和 API 响应
- CDN 缓存: 静态资源使用 CDN
- 浏览器缓存: 设置合适的 Cache-Control

### 前端优化
- 代码分割: 使用动态导入
- 图片优化: 使用 WebP 格式，懒加载
- 虚拟滚动: 大数据列表使用虚拟滚动

## 安全设计

### 认证与授权
- JWT 认证: 使用 JWT 进行用户认证
- RBAC 权限: 基于角色的访问控制
- API 密钥: 外部服务使用 API 密钥

### 数据安全
- 加密存储: 敏感数据加密存储
- SQL 注入防护: 使用参数化查询
- XSS 防护: 输入输出过滤

### 网络安全
- HTTPS: 强制使用 HTTPS
- CORS: 配置合适的 CORS 策略
- 限流: API 请求限流

## 监控与日志

### 日志记录
- 结构化日志: 使用 JSON 格式
- 日志分级: ERROR, WARN, INFO, DEBUG
- 日志轮转: 定期清理旧日志

### 监控指标
- 系统指标: CPU、内存、磁盘、网络
- 应用指标: 请求量、响应时间、错误率
- 业务指标: 文章数、用户数、AI 处理数

### 告警机制
- 阈值告警: 指标超过阈值时告警
- 异常告警: 系统异常时告警
- 通知方式: 邮件、短信、Slack

## 部署架构

### 开发环境
- 本地开发: 使用 Docker Compose
- 热重载: 支持代码热重载
- 调试工具: 支持断点调试

### 生产环境
- 容器部署: 使用 Docker
- 负载均衡: 使用 Nginx
- 自动扩缩: 使用 Kubernetes (可选)

### CI/CD
- 代码检查: ESLint、Prettier
- 自动测试: 单元测试、集成测试
- 自动部署: Git push 触发部署

## 技术选型理由

### 为什么选择 Strapi 5
- Headless CMS 架构，前后端分离
- 强大的内容管理功能
- 丰富的插件生态
- 灵活的自定义能力

### 为什么选择 Next.js 15
- 服务端渲染，SEO 友好
- 优秀的性能表现
- 丰富的生态系统
- TypeScript 原生支持

### 为什么选择 shadcn/ui
- 基于 Radix UI，可访问性好
- 完全可定制
- 复制粘贴式使用，无需安装
- 与 Tailwind CSS 完美集成

### 为什么选择 MySQL
- 与现有配置一致
- 成熟稳定
- 丰富的工具支持
- 良好的性能表现
