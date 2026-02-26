# 健康资讯头条网站

中英文双语健康资讯平台，采用微服务架构。

## 技术栈

- 前端: Next.js 16+ / TypeScript / Tailwind CSS
- 后端: Python 3.11+ / Flask / SQLAlchemy
- 数据库: MySQL 8.0+ / Redis 7.0+
- API 文档: Swagger UI / Redoc

## 快速开始

### 使用 Docker Compose

```bash
docker-compose up -d
```

### 访问服务

- 前端: http://localhost:3000
- API 网关: http://localhost:5000
- Swagger UI: http://localhost:5000/api/docs
- Redoc: http://localhost:5000/api/redoc

## 性能优化

### 已完成的优化

1. **代码分割和懒加载**
   - 配置 Next.js Webpack 代码分割
   - 将 React 相关库打包到单独的 vendor chunk
   - 启用模块合并和作用域提升

2. **缓存策略**
   - 配置 Next.js 缓存策略
   - 启用 SWC 压缩
   - 配置性能阈值

3. **测试优化**
   - 为不同浏览器设置不同的超时时间
   - Chromium: 45 秒
   - Firefox: 90 秒（较慢，需要更多时间）
   - WebKit: 60 秒

4. **性能监控**
   - 创建定期运行链接巡检的脚本
   - 实现页面加载速度监控脚本

### 性能监控脚本

```bash
# 运行链接巡检
./frontend/scripts/run-link-check.sh

# 运行性能监控
./frontend/scripts/monitor-performance.sh
```

## 开发

### 运行前端开发服务器

```bash
cd frontend
npm run dev
```

### 运行后端服务

```bash
cd services/content-service
CONTENT_SERVICE_PORT=5007 python app.py
```

## 测试

### 运行 Playwright 测试

```bash
cd frontend
npx playwright test
```

### 运行链接巡检

```bash
cd frontend
npx playwright test tests/e2e/links.spec.ts
```

## 项目结构

```
xoffen/
├── frontend/              # 前端项目
│   ├── src/              # 源代码
│   ├── tests/            # 测试文件
│   └── scripts/          # 性能监控脚本
├── services/             # 后端服务
│   ├── content-service/  # 内容服务
│   ├── search-service/   # 搜索服务
│   └── recommendation-service/  # 推荐服务
└── admin-panel/          # 管理后台
```

## 相关文档

- [部署指南](frontend/DEPLOYMENT_GUIDE.md)
- [PWA 图标文档](frontend/PWA_ICONS.md)
- [热重载配置](HOT_RELOAD.md)
- [性能优化总结](docs/performance-optimization-summary.md)
