# 主题、国际化、GA4 和广告功能设计文档

**日期**: 2026-02-26
**项目**: HealthPulse - 健康脉搏

---

## 1. 主题切换（跟随系统主题）

### 实现方式
- 使用 `next-themes` 的 `system` 模式
- 自动适配用户的系统设置（prefers-color-scheme）
- 移除手动主题切换按钮

### 技术细节
- 在 `app/layout.tsx` 中设置 `defaultTheme="system"`
- 移除所有主题切换相关的 UI 组件
- 保留 `viewport.themeColor` 中的亮色/暗色主题色

### 文件变更
- `app/layout.tsx`: 修改 ThemeProvider 配置
- `app/providers.tsx`: 移除手动主题切换逻辑（如果有）

---

## 2. 国际化（URL 路由）

### 实现方式
- 使用 Next.js 13+ 的国际化路由
- 创建 `/zh/` 和 `/en/` 路由前缀
- 默认语言为中文

### 技术细节
- 重构目录结构：`app/[lang]/page.tsx`
- 创建中间件处理语言路由
- 使用 `next-intl` 的 `NextIntlClientProvider`
- 翻译文件：`messages/zh.json` 和 `messages/en.json`

### 路由示例
- `/` → 重定向到 `/zh/`
- `/zh/` → 中文首页
- `/en/` → 英文首页
- `/zh/articles/[id]` → 中文文章详情
- `/en/articles/[id]` → 英文文章详情

### 文件变更
- `app/[lang]/layout.tsx`: 新建语言布局
- `app/[lang]/page.tsx`: 新建语言首页
- `app/[lang]/articles/page.tsx`: 新建语言文章列表
- `app/[lang]/articles/[id]/page.tsx`: 新建语言文章详情
- `middleware.ts`: 新建语言路由中间件
- `messages/zh.json`: 中文翻译文件
- `messages/en.json`: 英文翻译文件
- `i18n.ts`: 国际化配置文件

---

## 3. GA4 代码统计

### 实现方式
- 在 `app/layout.tsx` 的 `<head>` 元素后添加 GA4 代码
- 使用 Next.js 的 `<Script>` 组件优化加载

### 技术细节
```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-LVTHPEM0PT"
  strategy="afterInteractive"
/>
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-LVTHPEM0PT');
  `}
</Script>
```

### 文件变更
- `app/layout.tsx`: 添加 GA4 Script 组件

---

## 4. 广告代码（首页 3 个）

### 实现方式
- 在首页分散放置 3 个广告位
- 位置：Hero 下方、文章列表上方、页面底部

### 技术细节
- 创建 `AdBanner.tsx` 组件
- 支持响应式设计
- 使用 `next/script` 异步加载广告代码

### 广告位布局
```
┌─────────────────────────────────┐
│         Hero Section          │
├─────────────────────────────────┤
│      Ad Banner #1           │  ← Hero 下方
├─────────────────────────────────┤
│      Article List            │
├─────────────────────────────────┤
│      Ad Banner #2           │  ← 文章列表上方
├─────────────────────────────────┤
│      Footer / Other          │
├─────────────────────────────────┤
│      Ad Banner #3           │  ← 页面底部
└─────────────────────────────────┘
```

### AdBanner 组件接口
```tsx
interface AdBannerProps {
  position: 'hero-bottom' | 'list-top' | 'page-bottom';
  className?: string;
}
```

### 文件变更
- `components/AdBanner.tsx`: 新建广告横幅组件
- `app/[lang]/page.tsx`: 集成 3 个广告位

---

## 5. 实施顺序

1. 主题切换（跟随系统主题）
2. 国际化（URL 路由）
3. GA4 代码统计
4. 广告代码（首页 3 个）

---

## 6. 测试计划

### 主题切换测试
- 在亮色系统环境下验证亮色主题
- 在暗色系统环境下验证暗色主题
- 切换系统主题设置，验证页面自动更新

### 国际化测试
- 访问 `/` 验证重定向到 `/zh/`
- 访问 `/zh/` 验证中文内容
- 访问 `/en/` 验证英文内容
- 验证所有页面路由正常

### GA4 测试
- 使用浏览器开发者工具验证 GA4 脚本加载
- 使用 Google Analytics 实时报告验证数据上报

### 广告测试
- 验证 3 个广告位正确显示
- 验证广告代码异步加载
- 验证响应式布局

---

## 7. 注意事项

- 国际化重构需要迁移所有现有页面到 `app/[lang]/` 目录
- 翻译文件需要覆盖所有文本内容
- 广告代码需要符合 Google AdSense 政策
- GA4 代码需要确保在生产环境正确配置
