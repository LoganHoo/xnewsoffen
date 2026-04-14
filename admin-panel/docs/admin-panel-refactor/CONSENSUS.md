# CONSENSUS - 需求确认文档

## 最终执行目标

基于用户确认，项目改造方案如下：

### 1. 部署架构
- **方案**: Docker Compose 统一管理
- **优势**: 便于开发、测试和部署，环境一致性高
- **包含服务**:
  - Strapi Admin (内容管理)
  - Next.js Admin (运营后台)
  - MySQL (数据库)
  - Redis (缓存)
  - Nginx (反向代理，可选)

### 2. 数据库选择
- **方案**: MySQL
- **原因**: 与现有 .env 配置保持一致，减少迁移成本
- **配置**:
  - 主机: 49.233.10.199:3306
  - 数据库: quantdb (或新建 strapi_db)
  - 用户: nextai

### 3. 前端展示站点
- **方案**: 使用现有站点
- **说明**: 暂不开发展示站点，专注于后台管理系统开发
- **未来扩展**: 可通过 Strapi API 为现有站点提供数据

### 4. 现有代码处理
- **方案**: 完全重构
- **说明**: 不保留现有 admin-panel 代码，按照新需求全新开发
- **参考价值**: 现有代码可作为 UI 设计和功能参考

## 核心功能清单

### Strapi Admin (记者工作台)
- [ ] 文章内容录入（中英文）
- [ ] AI 自动化流程集成
- [ ] API 配置管理
- [ ] 内容采集管理
- [ ] 媒体库管理
- [ ] 用户权限管理

### Next.js Admin (站长/运营工作台)
- [ ] 响应式侧边栏
- [ ] 数据看板（Kanban 布局）
- [ ] 用户管理表格
- [ ] 数据图表（ECharts/Recharts）
- [ ] 评论管理
- [ ] AI 状态监控
- [ ] 网站数据分析

## 技术栈确认

### 后端 (Strapi)
- **框架**: Strapi 5
- **数据库**: MySQL
- **AI 集成**: DeepSeek-R1:1.5b
- **API**: RESTful + GraphQL

### 前端 (Next.js Admin)
- **框架**: Next.js 15
- **UI 组件**: shadcn/ui
- **样式**: Tailwind CSS
- **图标**: Lucide Icons
- **状态管理**: React Context / Zustand
- **数据获取**: TanStack Query

### 基础设施
- **容器化**: Docker Compose
- **缓存**: Redis
- **反向代理**: Nginx (可选)

## AI 集成方案

### DeepSeek 模型配置
- **端点**: `http://aia.newoffen.com:11434/api/generate`
- **模型**: `deepseek-r1:1.5b`
- **系统提示词**: 20年专业中英文互联网内容编辑人设

### 自动化流程
1. 文章采集/录入 → Strapi
2. Strapi Lifecycle Hook 触发
3. 调用 DeepSeek API 处理
4. 自动生成:
   - 摘要 (summary)
   - 标签 (tags)
   - SEO 关键词 (seo_keywords)
   - 英文版本 (english_version)

## 数据流设计

### 内容流
```
采集/录入 → Strapi → AI 处理 → 存储 → Next.js Admin 展示
```

### 数据同步
- **方式**: API 直接调用 Strapi
- **实时性**: 按需获取
- **缓存**: Redis 缓存热点数据

## SEO 优化策略

### 健康领域优化
- **长尾词插入**: 文章前 10% 内容自然嵌入
- **结构化数据**: JSON-LD (Article, FAQ)
- **E-E-A-T**: 专业性、权威性、可靠性

### 技术实现
- **ISR**: 增量静态再生（10分钟刷新）
- **元数据**: 自动生成 title, description, keywords
- **Sitemap**: 自动生成和更新

## 开发优先级

### P0 - 核心功能（第一周）
1. Docker Compose 环境搭建
2. Strapi 项目初始化和配置
3. Next.js Admin 项目初始化
4. 基础 UI 组件开发
5. AI 接口集成和测试

### P1 - 重要功能（第二周）
1. Strapi 内容模型设计
2. Next.js Admin 数据看板
3. 用户管理系统
4. 数据同步机制

### P2 - 增强功能（第三周）
1. 评论管理系统
2. AI 状态监控
3. 数据分析和图表
4. 性能优化

## 质量标准

### 代码质量
- TypeScript 严格模式
- ESLint + Prettier
- 单元测试覆盖率 > 80%
- 组件文档完整

### 性能指标
- 首屏加载 < 2s
- API 响应 < 200ms
- 支持 1000+ 并发用户
- Lighthouse 评分 > 90

### 安全要求
- API 密钥环境变量管理
- JWT 认证
- RBAC 权限控制
- SQL 注入防护
- XSS 防护

## 风险缓解

### AI 接口风险
- **问题**: 当前接口返回 405 错误
- **缓解**: 先实现 Mock 数据，接口修复后切换

### 数据同步风险
- **问题**: Strapi 与 Next.js 数据一致性
- **缓解**: 使用 Redis 缓存 + 定期同步

### 性能风险
- **问题**: 大量数据加载性能
- **缓解**: 分页加载 + 虚拟滚动 + 缓存

## 交付物清单

### 文档
- [x] ALIGNMENT.md (需求对齐)
- [x] CONSENSUS.md (需求确认)
- [ ] DESIGN.md (架构设计)
- [ ] TASK_FLOW.md (任务流程)
- [ ] ACCEPTANCE.md (验收测试)
- [ ] FINAL.md (交付总结)

### 代码
- [ ] Docker Compose 配置
- [ ] Strapi 项目代码
- [ ] Next.js Admin 项目代码
- [ ] AI 集成服务代码
- [ ] 测试代码

### 部署
- [ ] 生产环境配置
- [ ] CI/CD 配置
- [ ] 监控告警配置

## 下一步行动

进入 **Architect 阶段**，进行详细的架构设计。
