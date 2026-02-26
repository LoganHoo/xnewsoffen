# 分类列表页设计规范 - Health News

## 📄 页面结构

### 1. Skip Link（跳转链接）
```html
<a href="#main-content" class="sr-only focus:not-sr-only focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2">
  跳转到主要内容
</a>
```

### 2. 导航栏（固定顶部）
**位置**：`fixed top-0 left-0 right-0 z-50`
**高度**：`h-20` (80px)
**背景**：`bg-white shadow`
**内边距**：`px-4 py-6`

**内容**：
- 左侧：返回首页按钮
- 右侧：分类标题 + 分类数量

**返回按钮**：
```tsx
<Link href="/" 
      className="text-cyan-700 hover:text-cyan-800 font-medium
                 focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                 transition-colors duration-200 cursor-pointer">
  ← 返回首页
</Link>
```

**分类信息**：
```tsx
<div>
  <h1 className="text-3xl font-bold text-gray-900">
    分类浏览
  </h1>
  <p className="text-gray-600">
    找到 {categories.length} 个分类
  </p>
</div>
```

### 3. 分类列表
**内边距**：`pt-24 pb-12`（考虑固定导航栏）
**背景**：`bg-cyan-50`
**最大宽度**：`max-w-7xl mx-auto px-4`

**布局**：网格布局
- Mobile：`grid-cols-1`
- Tablet：`md:grid-cols-2`
- Desktop：`lg:grid-cols-3`
- 间距：`gap-6`

**卡片设计**：
- 背景：`bg-white`
- 阴影：`shadow-md`
- 圆角：`rounded-lg`
- 内边距：`p-6`
- 悬停：`hover:shadow-xl hover:-translate-y-1 transition-all duration-300`

**卡片内容**：
1. 分类名称（中文）：`text-2xl font-semibold text-gray-900 mb-2`
2. 分类名称（英文）：`text-gray-600 mb-4`
3. 浏览文章链接：`text-sm text-cyan-700 hover:text-cyan-800`

### 4. Footer
**背景**：`bg-white border-t border-gray-200`
**内边距**：`py-8`
**最大宽度**：`max-w-7xl mx-auto px-4`

**内容**：
- 版权信息：`text-center text-gray-600`

---

## 🎨 组件设计

### 分类卡片
```tsx
<Link href={`/categories/${category.id}`} 
      className="text-inherit no-underline">
  <article className="bg-white shadow-md rounded-lg p-6
                        hover:shadow-xl hover:-translate-y-1
                        focus:ring-2 focus:ring-cyan-500
                        transition-all duration-300 cursor-pointer">
    <h2 className="text-2xl font-semibold text-gray-900 mb-2">
      {category.name_zh}
    </h2>
    <p className="text-gray-600 mb-4">
      {category.name_en}
    </p>
    <div className="text-sm text-cyan-700 hover:text-cyan-800">
      浏览文章 →
    </div>
  </article>
</Link>
```

---

## 📐 响应式设计

### 断点策略
| 断点 | 屏幕宽度 | 网格列数 | 字体大小 |
|------|----------|----------|---------|
| Mobile | < 640px | 1 列 | 默认 |
| Tablet | ≥ 640px | 2 列 | 默认 |
| Desktop | ≥ 1024px | 3 列 | 默认 |

### 移动端优化
- ✅ 最小触摸目标：44x44px
- ✅ 按钮间距充足
- ✅ 无水平滚动
- ✅ 文本可读（16px 最小）

---

## ♿ 可访问性要求

### 键盘导航
- ✅ Tab 顺序：返回按钮 → 分类卡片
- ✅ 焦点状态：3px cyan-500 焦点环
- ✅ 跳转链接：允许跳过导航

### 屏幕阅读器
- ✅ 语义化 HTML（header, main, article, h1）
- ✅ 标题层级：H1 → H2
- ✅ ARIA 标签：图标按钮有描述

### 颜色对比度
- ✅ 主要文本：#111827 对 #FFFFFF（对比度 > 4.5:1）
- ✅ 次要文本：#4B5563 对 #FFFFFF（对比度 > 4.5:1）
- ✅ 链接：#0891B2 对 #FFFFFF（对比度 > 4.5:1）

---

## 🎯 交互设计

### 悬停效果
- 卡片：阴影增强 + 轻微上移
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

### 加载状态
- 骨架屏占位符
- 预留空间防止跳动
- 优雅降级

---

## 🚫 反模式（避免）

- ❌ 使用表情符号作为图标
- ❌ 悬停时布局偏移
- ❌ 过度动画
- ❌ 低对比度文本
- ❌ 固定导航栏遮挡内容
- ❌ 无跳转链接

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
- [ ] 语义化 HTML 标签
- [ ] 颜色对比度足够
- [ ] 键盘导航正常

---

## 🎨 设计示例代码

### 完整分类列表页
```tsx
export default async function CategoriesPage() {
  const categories = await fetchCategories();
  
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
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                分类浏览
              </h1>
              <p className="text-gray-600">
                找到 {categories.length} 个分类
              </p>
            </div>
          </div>
        </div>
      </header>
      
      <main id="main-content" className="max-w-7xl mx-auto px-4 py-8 pt-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={`/categories/${category.id}`}
              className="text-inherit no-underline"
            >
              <article className="bg-white shadow-md rounded-lg p-6
                                hover:shadow-xl hover:-translate-y-1
                                focus:ring-2 focus:ring-cyan-500
                                transition-all duration-300 cursor-pointer">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  {category.name_zh}
                </h2>
                <p className="text-gray-600 mb-4">
                  {category.name_en}
                </p>
                <div className="text-sm text-cyan-700 hover:text-cyan-800">
                  浏览文章 →
                </div>
              </article>
            </Link>
          ))}
        </div>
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
