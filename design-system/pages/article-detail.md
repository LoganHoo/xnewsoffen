# 文章详情页设计规范 - Health News

## 📄 页面结构

### 1. 导航栏（固定顶部）
**位置**：`fixed top-0 left-0 right-0 z-50`
**高度**：`h-20` (80px)
**背景**：`bg-white shadow`
**内边距**：`px-4 py-6`

**内容**：
- 左侧：返回首页按钮
- 右侧：可选（分享按钮等）

**返回按钮**：
```tsx
<Link href="/" 
      className="text-cyan-700 hover:text-cyan-800 font-medium
                 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                 transition-colors duration-200 cursor-pointer">
  ← 返回首页
</Link>
```

### 2. 文章内容区
**内边距**：`pt-24 pb-12`（考虑固定导航栏）
**背景**：`bg-cyan-50`
**最大宽度**：`max-w-4xl mx-auto px-4`

**文章卡片**：
- 背景：`bg-white`
- 阴影：`shadow-lg`
- 圆角：`rounded-xl`
- 内边距：`p-8`

### 3. 文章内容结构

#### 标题
```tsx
<h1 className="text-3xl font-bold text-gray-900 mb-6">
  {article.title}
</h1>
```

#### 元信息栏
**布局**：`flex gap-4 text-sm text-gray-500 mb-6`

**内容**：
- 作者：`✍️ {article.author}`
- 日期：`📅 {article.publishDate}`
- 浏览量：`👁️ {article.viewCount} 浏览`

#### 封面图片
```tsx
{article.coverImage && (
  <img
    src={article.coverImage}
    alt={article.title}
    className="w-full h-64 object-cover rounded-lg mb-6"
    loading="lazy"
  />
)}
```

#### 正文内容
```tsx
<div className="text-lg leading-relaxed text-gray-700">
  {article.content}
</div>
```

### 4. Footer
**背景**：`bg-white border-t border-gray-200`
**内边距**：`py-8`
**最大宽度**：`max-w-7xl mx-auto px-4`

**内容**：
- 版权信息：`text-center text-gray-600`

---

## 🎨 组件设计

### 返回按钮
```tsx
<Link href="/" 
      className="px-4 py-2 bg-cyan-700 text-white font-medium rounded-lg
                 hover:bg-cyan-800 hover:shadow-lg
                 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                 transition-all duration-200 cursor-pointer">
  ← 返回首页
</Link>
```

### 分享按钮组
```tsx
<div className="flex gap-2 mt-6">
  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg
                     hover:bg-gray-200 hover:shadow-md
                     focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                     transition-all duration-200 cursor-pointer"
          aria-label="分享到微信">
    微信
  </button>
  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg
                     hover:bg-gray-200 hover:shadow-md
                     focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                     transition-all duration-200 cursor-pointer"
          aria-label="分享到微博">
    微博
  </button>
</div>
```

---

## 📐 响应式设计

### 断点策略
| 断点 | 屏幕宽度 | 最大宽度 | 字体大小 |
|------|----------|---------|---------|
| Mobile | < 640px | 100% | 默认 |
| Tablet | ≥ 640px | 100% | 默认 |
| Desktop | ≥ 1024px | max-w-4xl | 默认 |

### 移动端优化
- ✅ 最小触摸目标：44x44px
- ✅ 按钮间距充足
- ✅ 无水平滚动
- ✅ 文本可读（16px 最小）
- ✅ 图片响应式（w-full）

---

## ♿ 可访问性要求

### 键盘导航
- ✅ Tab 顺序：返回按钮 → 分享按钮 → 文章内容
- ✅ 焦点状态：3px cyan-500 焦点环
- ✅ 跳转链接：允许跳过导航

### 屏幕阅读器
- ✅ 语义化 HTML（header, main, article, h1）
- ✅ 图片有描述性 alt 文本
- ✅ 按钮有 `aria-label`
- ✅ 时间使用 `<time>` 标签

### 颜色对比度
- ✅ 主要文本：#111827 对 #FFFFFF（对比度 > 4.5:1）
- ✅ 次要文本：#4B5563 对 #FFFFFF（对比度 > 4.5:1）
- ✅ 链接：#0891B2 对 #FFFFFF（对比度 > 4.5:1）

---

## 🎯 交互设计

### 悬停效果
- 按钮：背景色加深 + 阴影增强
- 链接：下划线显示

### 焦点状态
- 所有交互元素：3px cyan-500 焦点环
- 焦点偏移：2px

### 过渡动画
- 颜色过渡：200ms
- 变换过渡：300ms

---

## 📊 性能优化

### 图片优化
- 使用 Next.js Image 组件
- 响应式图片（srcset）
- 懒加载（loading="lazy"）
- WebP 格式
- 适当的尺寸和压缩

### 内容优化
- 预留空间防止跳动
- 优雅降级
- 文本内容优先渲染

---

## 🚫 反模式（避免）

- ❌ 使用表情符号作为图标
- ❌ 悬停时布局偏移
- ❌ 过度动画
- ❌ 低对比度文本
- ❌ 固定导航栏遮挡内容
- ❌ 无跳转链接
- ❌ 图片缺少 alt 文本

---

## ✅ 交付前检查清单

### 视觉质量
- [ ] 无表情符号作为图标
- [ ] 所有图标来自一致图标集
- [ ] 悬停状态不导致布局偏移
- [ ] 使用主题颜色

### 交互
- [ ] 所有可点击元素有 `cursor-pointer`
- [ ] 悬停状态提供清晰反馈
- [ ] 过渡平滑（150-300ms）
- [ ] 焦点状态可见

### 布局
- [ ] 固定导航栏有适当间距
- [ ] 无内容隐藏在导航栏后
- [ ] 响应式：375px、768px、1024px、1440px
- [ ] 移动端无水平滚动

### 可访问性
- [ ] 所有图片有 alt 文本
- [ ] 语义化 HTML 标签
- [ ] 颜色对比度足够
- [ ] 键盘导航正常
- [ ] 按钮有 `aria-label`

---

## 🎨 设计示例代码

### 完整文章详情页
```tsx
export default async function ArticleDetailPage({ params }) {
  const article = await fetchArticle(params.id);
  
  if (!article) {
    return (
      <div className="min-h-screen bg-cyan-50">
        <div className="text-center py-12">
          <h1 className="text-2xl mb-4">文章未找到</h1>
          <Link href="/" className="text-cyan-700 hover:text-cyan-800">
            返回首页
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-cyan-50">
      <header className="bg-white shadow fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/" 
                  className="text-cyan-700 hover:text-cyan-800 font-medium
                             focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                             transition-colors duration-200 cursor-pointer">
              ← 返回首页
            </Link>
          </div>
        </div>
      </header>
      
      <main id="main-content" className="max-w-4xl mx-auto px-4 py-8 pt-24">
        <article className="bg-white shadow-lg rounded-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {article.title}
          </h1>
          
          <div className="flex gap-4 text-sm text-gray-500 mb-6">
            {article.author && (
              <span>✍️ {article.author}</span>
            )}
            {article.publishDate && (
              <span>📅 {new Date(article.publishDate).toLocaleDateString('zh-CN')}</span>
            )}
            <span>👁️ {article.viewCount} 浏览</span>
          </div>
          
          {article.coverImage && (
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
              loading="lazy"
            />
          )}
          
          <div className="text-lg leading-relaxed text-gray-700">
            {article.content}
          </div>
          
          <div className="flex gap-2 mt-6">
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg
                               hover:bg-gray-200 hover:shadow-md
                               focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                               transition-all duration-200 cursor-pointer"
                    aria-label="分享到微信">
              微信
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg
                               hover:bg-gray-200 hover:shadow-md
                               focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                               transition-all duration-200 cursor-pointer"
                    aria-label="分享到微博">
              微博
            </button>
          </div>
        </article>
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            © 2026 健康资讯头条. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
```
