# 健康资讯头条网站 - 实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 构建一个中英文双语的健康资讯头条网站，采用微服务架构，包含前端 Next.js 和多个后端 Python Flask 服务。

**Architecture:** 采用前后端分离的微服务架构，包含 API 网关、内容服务、用户服务、搜索服务和推荐服务。使用 TDD 模式开发，每个服务都有独立的测试套件。

**Tech Stack:** 前端 - Next.js 16+ / TypeScript / Tailwind CSS; 后端 - Python 3.11+ / Flask / SQLAlchemy; 数据库 - MySQL 8.0+ / Redis 7.0+; API 文档 - Swagger UI / Redoc

---

## 阶段一：项目初始化和基础设施

### Task 1: 创建项目目录结构

**Files:**
- Create: `docker-compose.yml`
- Create: `.env.example`
- Create: `.gitignore`
- Create: `README.md`

**Step 1: 创建项目根目录文件**

```bash
# 创建 .gitignore
cat > .gitignore << 'EOF'
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
venv/
ENV/
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg

# Node
node_modules/
.next/
out/
npm-debug.log
yarn-error.log
yarn-debug.log

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Environment
.env
.env.local

# Database
*.db
*.sqlite

# Logs
*.log
logs/

# Docker
docker-compose.override.yml
EOF

# 创建 .env.example
cat > .env.example << 'EOF'
# MySQL
MYSQL_HOST=mysql
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DATABASE=health_news

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# JWT
JWT_SECRET_KEY=your-super-secret-key-change-in-production
JWT_ACCESS_TOKEN_EXPIRES=3600

# API
API_GATEWAY_PORT=5000
CONTENT_SERVICE_PORT=5001
USER_SERVICE_PORT=5002
SEARCH_SERVICE_PORT=5003
RECOMMENDATION_SERVICE_PORT=5004
EOF

# 创建 README.md
cat > README.md << 'EOF'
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
EOF

# 创建 docker-compose.yml（基础版本）
cat > docker-compose.yml << 'EOF'
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: health-news-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: health_news
    volumes:
      - mysql-data:/var/lib/mysql
    ports:
      - "3306:3306"
    networks:
      - health-news-network

  redis:
    image: redis:7.0-alpine
    container_name: health-news-redis
    volumes:
      - redis-data:/data
    ports:
      - "6379:6379"
    networks:
      - health-news-network

volumes:
  mysql-data:
  redis-data:

networks:
  health-news-network:
    driver: bridge
EOF
```

**Step 2: 验证文件创建**

Run: `ls -la`
Expected: 看到 .gitignore, .env.example, README.md, docker-compose.yml 文件

**Step 3: 提交**

```bash
git init
git add .gitignore .env.example README.md docker-compose.yml docs/
git commit -m "feat: init project structure and design docs"
```

---

### Task 2: 创建后端基础服务模板

**Files:**
- Create: `services/api-gateway/requirements.txt`
- Create: `services/api-gateway/app.py`
- Create: `services/api-gateway/config.py`
- Create: `services/content-service/requirements.txt`
- Create: `services/content-service/app.py`
- Create: `services/content-service/config.py`
- Create: `services/content-service/models.py`
- Create: `services/user-service/requirements.txt`
- Create: `services/user-service/app.py`
- Create: `services/user-service/config.py`
- Create: `services/search-service/requirements.txt`
- Create: `services/search-service/app.py`
- Create: `services/recommendation-service/requirements.txt`
- Create: `services/recommendation-service/app.py`

**Step 1: 创建通用 requirements.txt**

```bash
mkdir -p services/api-gateway services/content-service services/user-service services/search-service services/recommendation-service

# 创建通用的 requirements.txt
cat > services/api-gateway/requirements.txt << 'EOF'
Flask==3.0.0
flask-cors==4.0.0
requests==2.31.0
python-dotenv==1.0.0
EOF

cat > services/content-service/requirements.txt << 'EOF'
Flask==3.0.0
flask-cors==4.0.0
flask-sqlalchemy==3.1.1
flask-marshmallow==0.15.0
marshmallow-sqlalchemy==0.29.0
pymysql==1.1.0
cryptography==41.0.7
redis==5.0.1
python-dotenv==1.0.0
flask-restx==1.3.0
EOF

cat > services/user-service/requirements.txt << 'EOF'
Flask==3.0.0
flask-cors==4.0.0
flask-sqlalchemy==3.1.1
flask-jwt-extended==4.6.0
flask-marshmallow==0.15.0
marshmallow-sqlalchemy==0.29.0
pymysql==1.1.0
cryptography==41.0.7
redis==5.0.1
python-dotenv==1.0.0
werkzeug==3.0.1
flask-restx==1.3.0
EOF

cat > services/search-service/requirements.txt << 'EOF'
Flask==3.0.0
flask-cors==4.0.0
flask-sqlalchemy==3.1.1
pymysql==1.1.0
redis==5.0.1
python-dotenv==1.0.0
flask-restx==1.3.0
EOF

cat > services/recommendation-service/requirements.txt << 'EOF'
Flask==3.0.0
flask-cors==4.0.0
flask-sqlalchemy==3.1.1
pymysql==1.1.0
redis==5.0.1
python-dotenv==1.0.0
numpy==1.26.2
scipy==1.11.4
flask-restx==1.3.0
EOF
```

**Step 2: 创建 API 网关基础应用**

```python
# services/api-gateway/config.py
import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    CONTENT_SERVICE_URL = os.getenv('CONTENT_SERVICE_URL', 'http://localhost:5001')
    USER_SERVICE_URL = os.getenv('USER_SERVICE_URL', 'http://localhost:5002')
    SEARCH_SERVICE_URL = os.getenv('SEARCH_SERVICE_URL', 'http://localhost:5003')
    RECOMMENDATION_SERVICE_URL = os.getenv('RECOMMENDATION_SERVICE_URL', 'http://localhost:5004')
    PORT = int(os.getenv('API_GATEWAY_PORT', 5000))

# services/api-gateway/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
from config import Config

app = Flask(__name__)
CORS(app)

def proxy_request(service_url, path):
    url = f"{service_url}{path}"
    try:
        response = requests.request(
            method=request.method,
            url=url,
            headers={key: value for key, value in request.headers if key != 'Host'},
            data=request.get_data(),
            cookies=request.cookies,
            allow_redirects=False,
            params=request.args
        )
        return (response.content, response.status_code, response.headers.items())
    except requests.exceptions.RequestException as e:
        return jsonify({'success': False, 'error': str(e)}), 503

@app.route('/api/v1/content/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
def content_proxy(path):
    return proxy_request(Config.CONTENT_SERVICE_URL, f'/api/v1/{path}')

@app.route('/api/v1/user/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
def user_proxy(path):
    return proxy_request(Config.USER_SERVICE_URL, f'/api/v1/{path}')

@app.route('/api/v1/search/<path:path>', methods=['GET', 'POST'])
def search_proxy(path):
    return proxy_request(Config.SEARCH_SERVICE_URL, f'/api/v1/{path}')

@app.route('/api/v1/recommendation/<path:path>', methods=['GET'])
def recommendation_proxy(path):
    return proxy_request(Config.RECOMMENDATION_SERVICE_URL, f'/api/v1/{path}')

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'success': True, 'message': 'API Gateway is healthy'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
```

**Step 3: 创建内容服务基础应用**

```python
# services/content-service/config.py
import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv(
        'DATABASE_URL',
        'mysql+pymysql://root:root@localhost:3306/health_news'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
    PORT = int(os.getenv('CONTENT_SERVICE_PORT', 5001))

# services/content-service/models.py
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Category(db.Model):
    __tablename__ = 'categories'
    id = db.Column(db.Integer, primary_key=True)
    name_en = db.Column(db.String(50), nullable=False)
    name_zh = db.Column(db.String(50), nullable=False)
    slug = db.Column(db.String(50), unique=True, nullable=False)
    articles = db.relationship('Article', backref='category', lazy=True)

class Article(db.Model):
    __tablename__ = 'articles'
    id = db.Column(db.Integer, primary_key=True)
    title_en = db.Column(db.String(200), nullable=False)
    title_zh = db.Column(db.String(200), nullable=False)
    content_en = db.Column(db.Text, nullable=False)
    content_zh = db.Column(db.Text, nullable=False)
    summary_en = db.Column(db.String(500))
    summary_zh = db.Column(db.String(500))
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'))
    cover_image = db.Column(db.String(255))
    author = db.Column(db.String(100))
    publish_date = db.Column(db.DateTime)
    view_count = db.Column(db.Integer, default=0)
    like_count = db.Column(db.Integer, default=0)
    share_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# services/content-service/app.py
from flask import Flask, jsonify
from flask_cors import CORS
from flask_restx import Api, Resource
from config import Config
from models import db, Article, Category

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

db.init_app(app)

api = Api(
    app,
    version='1.0',
    title='Content Service API',
    description='健康资讯内容服务 API',
    doc='/api/docs'
)

ns = api.namespace('api/v1', description='内容操作')

@ns.route('/health')
class HealthCheck(Resource):
    def get(self):
        return {'success': True, 'message': 'Content Service is healthy'}

@ns.route('/articles')
class ArticleList(Resource):
    def get(self):
        articles = Article.query.order_by(Article.publish_date.desc()).limit(20).all()
        return {
            'success': True,
            'data': {
                'articles': [
                    {
                        'id': a.id,
                        'title': a.title_zh,
                        'summary': a.summary_zh,
                        'coverImage': a.cover_image,
                        'author': a.author,
                        'publishDate': a.publish_date.isoformat() if a.publish_date else None,
                        'viewCount': a.view_count
                    } for a in articles
                ]
            }
        }

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=Config.PORT, debug=True)
```

**Step 4: 提交**

```bash
git add services/
git commit -m "feat: add backend service templates"
```

---

## 阶段二：前端 Next.js 应用

### Task 3: 初始化 Next.js 前端

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/tsconfig.json`
- Create: `frontend/next.config.js`
- Create: `frontend/tailwind.config.ts`
- Create: `frontend/postcss.config.js`
- Create: `frontend/.env.local.example`
- Create: `frontend/src/app/page.tsx`
- Create: `frontend/src/app/layout.tsx`
- Create: `frontend/src/app/globals.css`
- Create: `frontend/src/lib/api.ts`
- Create: `frontend/src/types/index.ts`

**Step 1: 创建前端基础配置文件**

```bash
mkdir -p frontend/src/app frontend/src/lib frontend/src/types frontend/src/components

# package.json
cat > frontend/package.json << 'EOF'
{
  "name": "health-news-frontend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.1.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@tanstack/react-query": "^5.17.9",
    "zustand": "^4.4.7",
    "axios": "^1.6.5",
    "lucide-react": "^0.309.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.4.0",
    "postcss": "^8",
    "autoprefixer": "^10.0.1",
    "eslint": "^8",
    "eslint-config-next": "14.1.0"
  }
}
EOF

# tsconfig.json
cat > frontend/tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name": "next"}],
    "baseUrl": ".",
    "paths": {"@/*": ["./src/*"]}
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF

# next.config.js
cat > frontend/next.config.js << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
EOF

# tailwind.config.ts
cat > frontend/tailwind.config.ts << 'EOF'
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
EOF

# postcss.config.js
cat > frontend/postcss.config.js << 'EOF'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
EOF

# .env.local.example
cat > frontend/.env.local.example << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
EOF
```

**Step 2: 创建类型定义**

```typescript
// frontend/src/types/index.ts
export interface Article {
  id: number;
  title: string;
  summary: string;
  coverImage?: string;
  author?: string;
  publishDate?: string;
  viewCount: number;
  likeCount?: number;
  content?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: { code: string; message: string };
}
```

**Step 3: 创建 API 客户端**

```typescript
// frontend/src/lib/api.ts
import axios from 'axios';
import type { Article, ApiResponse } from '@/types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const articleApi = {
  getArticles: async (): Promise<ApiResponse<{ articles: Article[] }>> => {
    const response = await api.get('/content/articles');
    return response.data;
  },
};

export default api;
```

**Step 4: 创建基础页面和样式**

```css
/* frontend/src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

```typescript
// frontend/src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '健康资讯头条 | Health News',
  description: '中英文双语健康资讯平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
```

```typescript
// frontend/src/app/page.tsx
'use client';

import { useQuery } from '@tanstack/react-query';
import { articleApi } from '@/lib/api';

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['articles'],
    queryFn: articleApi.getArticles,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>加载中...</p>
      </div>
    );
  }

  const articles = data?.data?.articles || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">健康资讯头条</h1>
          <p className="text-gray-600">Health News</p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {article.title}
              </h2>
              <p className="text-gray-600 mb-4">{article.summary}</p>
              <div className="text-sm text-gray-500">
                <span>👁️ {article.viewCount}</span>
                {article.author && <span className="ml-4">✍️ {article.author}</span>}
              </div>
            </article>
          ))}
        </div>
        
        {articles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无文章</p>
          </div>
        )}
      </main>
    </div>
  );
}
```

**Step 5: 提交**

```bash
git add frontend/
git commit -m "feat: init Next.js frontend"
```

---

## 阶段三：内容服务完整实现

### Task 4: 实现内容服务的完整功能

**Files:**
- Modify: `services/content-service/models.py`
- Modify: `services/content-service/app.py`
- Create: `services/content-service/schemas.py`
- Create: `services/content-service/tests/test_content.py`

**Step 1: 编写测试用例（TDD）**

```python
# services/content-service/tests/test_content.py
import pytest
from app import app, db
from models import Article, Category
from datetime import datetime

@pytest.fixture
def client():
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.drop_all()

def test_health_check(client):
    response = client.get('/api/v1/health')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True

def test_get_articles_empty(client):
    response = client.get('/api/v1/articles')
    assert response.status_code == 200
    data = response.get_json()
    assert data['success'] is True
    assert 'articles' in data['data']
    assert len(data['data']['articles']) == 0

def test_create_and_get_article(client):
    with app.app_context():
        category = Category(
            name_en='Health',
            name_zh='健康',
            slug='health'
        )
        db.session.add(category)
        db.session.commit()
        
        article = Article(
            title_en='Test Article',
            title_zh='测试文章',
            content_en='Test content',
            content_zh='测试内容',
            summary_en='Test summary',
            summary_zh='测试摘要',
            category_id=category.id,
            author='Test Author',
            publish_date=datetime.utcnow()
        )
        db.session.add(article)
        db.session.commit()
    
    response = client.get('/api/v1/articles')
    assert response.status_code == 200
    data = response.get_json()
    assert len(data['data']['articles']) == 1
    assert data['data']['articles'][0]['title'] == '测试文章'
```

**Step 2: 运行测试验证失败**

Run: `cd services/content-service && python -m pytest tests/test_content.py -v`
Expected: FAIL (tables created but test may need adjustments)

**Step 3: 完善 models.py 和 schemas.py**

```python
# services/content-service/schemas.py
from flask_marshmallow import Marshmallow
from models import Article, Category

ma = Marshmallow()

class CategorySchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Category

class ArticleSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Article
        include_fk = True
```

**Step 4: 完善 app.py**

（在现有基础上添加更多端点）

**Step 5: 运行测试验证通过**

Run: `cd services/content-service && python -m pytest tests/test_content.py -v`
Expected: PASS

**Step 6: 提交**

```bash
git add services/content-service/
git commit -m "feat: complete content service with tests"
```

---

## 阶段四：用户服务实现

### Task 5: 实现用户服务

**Files:**
- Create: `services/user-service/models.py`
- Create: `services/user-service/schemas.py`
- Create: `services/user-service/app.py`
- Create: `services/user-service/tests/test_user.py`

（类似内容服务的 TDD 流程）

---

## 阶段五：Docker Compose 完整部署

### Task 6: 完善 Docker Compose 配置

**Files:**
- Modify: `docker-compose.yml`
- Create: `services/api-gateway/Dockerfile`
- Create: `services/content-service/Dockerfile`
- Create: `services/user-service/Dockerfile`
- Create: `services/search-service/Dockerfile`
- Create: `services/recommendation-service/Dockerfile`
- Create: `frontend/Dockerfile`

**Step 1: 创建 Dockerfile**

```dockerfile
# services/api-gateway/Dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["python", "app.py"]
```

（为所有服务创建类似的 Dockerfile）

**Step 2: 更新 docker-compose.yml**

添加所有服务的配置

**Step 3: 提交**

```bash
git add docker-compose.yml services/*/Dockerfile frontend/Dockerfile
git commit -m "feat: add Docker configuration"
```

---

## 后续任务

### Task 7: 实现搜索服务

### Task 8: 实现推荐服务

### Task 9: 数据库初始化脚本和种子数据

### Task 10: API 文档完善（Swagger/Redoc）

### Task 11: 前端功能完善（语言切换、搜索、用户功能）

### Task 12: 集成测试和端到端测试

---

**计划已保存至 `docs/plans/2026-02-25-health-news-implementation.md`**

**两种执行选项：**

**1. Subagent-Driven (本会话)** - 我会为每个任务分配子代理，在任务之间进行代码审查，快速迭代

**2. Parallel Session (独立会话)** - 使用 executing-plans 在新会话中打开，通过检查点批量执行

您希望使用哪种方式？
