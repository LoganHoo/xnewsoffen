# ALIGNMENT - 需求对齐文档

## 任务概述
将现有的 Next.js Admin Panel 改造为双后台系统：
- **Strapi Admin**: 内容录入、AI 自动化流程、API 配置（记者工作台）
- **Next.js Admin**: 数据分析、用户管理、评论处理、AI 状态监控（站长/运营工作台）

## 需求边界

### 明确的需求
1. **双后台架构**: Strapi + Next.js 分离
2. **技术栈升级**: Next.js 15, shadcn/ui, Tailwind CSS, Lucide Icons
3. **核心功能**:
   - 响应式侧边栏
   - 看板 (Kanban) 布局
   - 用户管理表格
   - 数据图表
4. **AI 集成**: DeepSeek-R1:1.5b 本地模型
5. **SEO 优化**: 针对健康领域的中英文内容

### 歧义询问清单

#### 1. Strapi 部署方式
- **问题**: Strapi Admin 是独立部署还是与 Next.js 同一服务器？
- **选项**:
  - A: 独立部署（推荐，便于扩展）
  - B: 同一服务器部署
  - C: Docker Compose 统一管理

#### 2. 数据库选择
- **问题**: Strapi 使用哪种数据库？
- **选项**:
  - A: PostgreSQL（推荐，生产环境）
  - B: MySQL（与现有配置一致）
  - C: SQLite（开发环境）

#### 3. AI 模型接口
- **问题**: DeepSeek 模型接口是否已就绪？
- **当前状态**: `http://aia.newoffen.com:11434/api/generate` 返回 405 错误
- **需要确认**:
  - 接口是否支持 POST 请求？
  - 是否需要认证？
  - 请求体格式是什么？

#### 4. 内容采集方式
- **问题**: 健康资讯采集使用什么方式？
- **选项**:
  - A: Python 脚本定时采集
  - B: Strapi 插件集成
  - C: 手动录入为主

#### 5. 前端展示站点
- **问题**: 是否需要同时开发面向用户的展示站点？
- **选项**:
  - A: 需要（Next.js 15 + ISR）
  - B: 暂不需要，只做后台管理
  - C: 使用现有站点

#### 6. 用户认证系统
- **问题**: 双后台的用户认证如何设计？
- **选项**:
  - A: 独立认证系统
  - B: 统一认证（JWT + Redis）
  - C: 第三方认证（OAuth）

#### 7. 数据同步策略
- **问题**: Strapi 与 Next.js Admin 的数据如何同步？
- **选项**:
  - A: Webhook 实时同步
  - B: 定时轮询
  - C: API 直接调用 Strapi

#### 8. 国际化支持
- **问题**: 中英文切换的实现方式？
- **选项**:
  - A: Strapi i18n 插件
  - B: 自定义字段（content_zh, content_en）
  - C: 独立内容库

#### 9. 部署环境
- **问题**: 生产环境部署方案？
- **选项**:
  - A: Vercel（Next.js）+ Railway（Strapi）
  - B: 自建服务器 + Docker Compose
  - C: 云服务器 + Nginx 反向代理

#### 10. 现有代码处理
- **问题**: 现有 admin-panel 代码如何处理？
- **选项**:
  - A: 完全重构
  - B: 部分保留并迁移
  - C: 作为参考重新开发

## 技术栈约束

### 必须使用
- Next.js 15+
- shadcn/ui
- Tailwind CSS
- Lucide Icons
- Strapi 5

### 可选技术
- Typesense（搜索）
- Redis（缓存）
- PostgreSQL/MySQL（数据库）
- Docker（部署）

## 质量标准

### 代码规范
- TypeScript 严格模式
- ESLint + Prettier
- 组件化开发
- 响应式设计

### 性能要求
- 首屏加载 < 2s
- API 响应 < 200ms
- 支持 1000+ 并发用户

### 安全要求
- API 密钥管理
- 用户认证与授权
- SQL 注入防护
- XSS 防护

## 依赖关系

### 外部依赖
- DeepSeek AI 模型接口
- 健康资讯数据源
- 邮件服务（可选）

### 内部依赖
- MySQL/PostgreSQL 数据库
- Redis 缓存
- 对象存储（图片、文件）

## 风险评估

### 高风险项
1. AI 模型接口不稳定（405 错误）
2. Strapi 与 Next.js 数据同步复杂度
3. 中英文内容管理复杂度

### 中风险项
1. 性能优化挑战
2. SEO 优化效果不确定
3. 部署环境配置复杂

### 低风险项
1. UI 组件开发
2. 基础功能实现
3. 数据库设计

## 成功标准

### 功能完整性
- [ ] Strapi Admin 正常运行
- [ ] Next.js Admin 正常运行
- [ ] AI 自动化流程可用
- [ ] 数据同步正常

### 性能指标
- [ ] 首屏加载 < 2s
- [ ] API 响应 < 200ms
- [ ] 支持 1000+ 并发用户

### 用户体验
- [ ] 响应式设计适配
- [ ] 操作流程顺畅
- [ ] 错误提示友好

## 下一步行动

等待用户确认上述歧义问题后，进入 Architect 阶段。
