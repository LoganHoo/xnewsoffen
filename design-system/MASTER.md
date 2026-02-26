# Health News - UI/UX 设计系统

## 🎨 设计系统概览

### 设计理念
**Accessible & Ethical** - 高对比度、大字体、键盘导航、屏幕阅读器友好、WCAG AAA 合规

### 模式
**Social Proof-Focused** - 社会证明聚焦模式
- CTA 位置：首屏上方
- 页面结构：Hero > Features > CTA

---

## 🎨 颜色系统

### 主色调
| 角色 | 十六进制 | Tailwind 类 | 用途 |
|------|---------|------------|------|
| Primary | `#0891B2` | `cyan-700` | 主要按钮、链接、强调元素 |
| Secondary | `#22D3EE` | `cyan-400` | 次要元素、装饰、悬停状态 |
| CTA | `#059669` | `emerald-600` | 行动号召按钮 |
| Background | `#ECFEFF` | `cyan-50` | 页面背景 |
| Text | `#164E63` | `cyan-900` | 主要文本 |

### 中性色
| 角色 | 十六进制 | Tailwind 类 |
|------|---------|------------|
| White | `#FFFFFF` | `white` |
| Gray-50 | `#F9FAFB` | `gray-50` |
| Gray-100 | `#F3F4F6` | `gray-100` |
| Gray-200 | `#E5E7EB` | `gray-200` |
| Gray-500 | `#6B7280` | `gray-500` |
| Gray-700 | `#374151` | `gray-700` |

### 语义色
| 角色 | 十六进制 | Tailwind 类 | 用途 |
|------|---------|------------|------|
| Success | `#10B981` | `emerald-500` | 成功消息 |
| Warning | `#F59E0B` | `amber-500` | 警告消息 |
| Error | `#EF4444` | `red-500` | 错误消息 |
| Info | `#3B82F6` | `blue-500` | 信息提示 |

---

## 🔤 字体系统

### 字体家族
```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&family=Noto+Sans+Hebrew:wght@300;400;500;700&display=swap');
```

| 用途 | 字体 | 字重 | 大小 | 行高 |
|------|------|------|------|------|
| H1 | Noto Sans SC | 700 | 2.25rem (36px) | 1.2 |
| H2 | Noto Sans SC | 700 | 1.875rem (30px) | 1.3 |
| H3 | Noto Sans SC | 600 | 1.5rem (24px) | 1.4 |
| H4 | Noto Sans SC | 600 | 1.25rem (20px) | 1.5 |
| Body | Noto Sans SC | 400 | 1rem (16px) | 1.75 |
| Small | Noto Sans SC | 400 | 0.875rem (14px) | 1.6 |

### 字体使用规则
- **最小字体大小**：16px（移动端）
- **行高**：正文 1.5-1.75
- **行长**：每行 65-75 个字符
- **标题层级**：H1 → H2 → H3 顺序使用

---

## 📐 间距系统

### 基础间距
| 单位 | Tailwind 类 | 像素值 | 用途 |
|------|------------|---------|------|
| xs | `space-y-1` | 4px | 紧密元素 |
| sm | `space-y-2` | 8px | 小间距 |
| md | `space-y-4` | 16px | 标准间距 |
| lg | `space-y-6` | 24px | 大间距 |
| xl | `space-y-8` | 32px | 区块间距 |
| 2xl | `space-y-12` | 48px | 章节间距 |

### 容器宽度
| 断点 | 最大宽度 | 用途 |
|-------|---------|------|
| Mobile | `max-w-md` | 448px | 小屏幕 |
| Tablet | `max-w-2xl` | 672px | 平板 |
| Desktop | `max-w-4xl` | 896px | 桌面 |
| Wide | `max-w-6xl` | 1152px | 宽屏 |
| Full | `max-w-7xl` | 1280px | 全宽 |

---

## 🎭 视觉效果

### 阴影
| 级别 | Tailwind 类 | 用途 |
|------|------------|------|
| Small | `shadow-sm` | 按钮悬停 |
| Medium | `shadow-md` | 卡片默认 |
| Large | `shadow-lg` | 卡片悬停 |
| XL | `shadow-xl` | 模态框 |
| 2XL | `shadow-2xl` | 下拉菜单 |

### 圆角
| 级别 | Tailwind 类 | 像素值 | 用途 |
|------|------------|---------|------|
| None | `rounded-none` | 0px | 容器 |
| Small | `rounded-sm` | 2px | 标签 |
| Medium | `rounded-md` | 6px | 按钮 |
| Large | `rounded-lg` | 8px | 卡片 |
| XL | `rounded-xl` | 12px | 模态框 |
| Full | `rounded-full` | 50% | 头像、徽章 |

### 过渡
| 属性 | Tailwind 类 | 持续时间 |
|------|------------|---------|
| Color | `transition-colors` | 200ms |
| Background | `transition-colors` | 200ms |
| Transform | `transition-transform` | 300ms |
| All | `transition-all` | 300ms |

---

## 📱 响应式断点

| 断点名称 | Tailwind 前缀 | 最小宽度 | 设备 |
|----------|--------------|---------|------|
| Mobile | 默认 | 0px | 手机 |
| sm | `sm:` | 640px | 大手机 |
| md | `md:` | 768px | 平板 |
| lg | `lg:` | 1024px | 小桌面 |
| xl | `xl:` | 1280px | 桌面 |
| 2xl | `2xl:` | 1536px | 大桌面 |

---

## ♿ 可访问性要求

### 键盘导航
- ✅ 所有交互元素可通过 Tab 键访问
- ✅ Tab 顺序与视觉顺序一致
- ✅ 清晰的焦点状态（3-4px 焦点环）
- ✅ 无键盘陷阱

### 焦点状态
```css
.focus-visible:focus {
  outline: 3px solid #0891B2;
  outline-offset: 2px;
}
```

### 跳转链接
```html
<a href="#main-content" class="sr-only focus:not-sr-only">
  跳转到主要内容
</a>
```

### 触摸目标
- ✅ 最小尺寸：44x44px
- ✅ 按钮和链接有足够的点击区域
- ✅ 间距充足，避免误触

### 颜色对比度
- ✅ 正常文本：最小 4.5:1
- ✅ 大文本（18px+）：最小 3:1
- ✅ 非文本元素：最小 3:1

### ARIA 标签
- ✅ 图标按钮有 `aria-label`
- ✅ 表单输入有关联的 `label`
- ✅ 动态内容有 `aria-live` 区域
- ✅ 语义化 HTML 标签

### 图片替代文本
- ✅ 所有图片有描述性 `alt` 文本
- ✅ 装饰性图片使用 `alt=""`
- ✅ 复杂图片提供详细描述

---

## 🚫 反模式（避免）

### 颜色
- ❌ 霓虹亮色
- ❌ AI 紫色/粉色渐变
- ❌ 低对比度文本
- ❌ 仅用颜色传达信息

### 动画
- ❌ 过度动画
- ❌ 快速闪烁
- ❌ 自动播放视频/音频
- ❌ 不尊重 `prefers-reduced-motion`

### 导航
- ❌ 水平滚动
- ❌ 固定导航栏遮挡内容
- ❌ 无跳转链接
- ❌ 不一致的导航模式

### 交互
- ❌ 无悬停反馈
- ❌ 无焦点状态
- ❌ 悬停时布局偏移
- ❌ 过小的触摸目标

---

## 📄 页面结构

### 首页
1. **Hero 区域**
   - 标题：健康资讯头条
   - 副标题：找到 X 篇文章
   - 导航：分类浏览、搜索

2. **文章列表**
   - 网格布局：移动端 1 列，平板 2 列，桌面 3 列
   - 卡片：标题、摘要、作者、浏览量
   - 悬停效果：阴影增强、轻微上移

3. **Footer**
   - 版权信息
   - 链接

### 分类页
1. **导航栏**
   - 返回按钮
   - 分类标题
   - 文章数量

2. **文章列表**
   - 按分类筛选
   - 网格布局

### 文章详情页
1. **导航栏**
   - 返回首页按钮

2. **文章内容**
   - 标题（H1）
   - 元信息：作者、日期、浏览量
   - 封面图片
   - 正文内容
   - 分享按钮

### 搜索页
1. **搜索框**
   - 大输入框
   - 搜索按钮

2. **搜索结果**
   - 结果列表
   - 无结果提示

---

## 🎯 交互设计

### 按钮状态
| 状态 | 样式 |
|------|------|
| Default | `bg-cyan-700 text-white hover:bg-cyan-800` |
| Hover | `hover:bg-cyan-800 hover:shadow-lg` |
| Focus | `focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2` |
| Disabled | `opacity-50 cursor-not-allowed` |
| Loading | `opacity-75 cursor-wait` |

### 卡片交互
| 状态 | 样式 |
|------|------|
| Default | `bg-white shadow-md rounded-lg` |
| Hover | `hover:shadow-xl hover:-translate-y-1` |
| Focus | `focus:ring-2 focus:ring-cyan-500` |

### 链接交互
| 状态 | 样式 |
|------|------|
| Default | `text-cyan-700 hover:text-cyan-800` |
| Hover | `hover:underline` |
| Focus | `focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2` |

---

## 📊 性能优化

### 图片优化
- ✅ 使用 WebP 格式
- ✅ 响应式图片（srcset）
- ✅ 懒加载（loading="lazy"）
- ✅ 适当的尺寸和压缩

### 动画性能
- ✅ 使用 `transform` 和 `opacity`
- ✅ 避免动画 `width`、`height`
- ✅ 尊重 `prefers-reduced-motion`

### 加载状态
- ✅ 骨架屏或加载指示器
- ✅ 预留空间防止内容跳动
- ✅ 优雅降级

---

## ✅ 交付前检查清单

### 视觉质量
- [ ] 无表情符号作为图标（使用 SVG：Heroicons/Lucide）
- [ ] 所有图标来自一致的图标集
- [ ] 品牌标识正确
- [ ] 悬停状态不导致布局偏移
- [ ] 直接使用主题颜色

### 交互
- [ ] 所有可点击元素有 `cursor-pointer`
- [ ] 悬停状态提供清晰的视觉反馈
- [ ] 过渡平滑（150-300ms）
- [ ] 键盘导航可见焦点状态

### 亮/暗模式
- [ ] 亮模式文本对比度足够（最小 4.5:1）
- [ ] 玻璃/透明元素在亮模式可见
- [ ] 两种模式下边框可见
- [ ] 交付前测试两种模式

### 布局
- [ ] 浮动元素有适当的边缘间距
- [ ] 无内容隐藏在固定导航栏后
- [ ] 响应式：375px、768px、1024px、1440px
- [ ] 移动端无水平滚动

### 可访问性
- [ ] 所有图片有 alt 文本
- [ ] 表单输入有标签
- [ ] 颜色不是唯一指示器
- [ ] 尊重 `prefers-reduced-motion`

---

## 🎨 设计示例代码

### 主按钮
```tsx
<button className="px-6 py-3 bg-cyan-700 text-white font-medium rounded-lg 
                   hover:bg-cyan-800 hover:shadow-lg 
                   focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                   transition-all duration-200
                   disabled:opacity-50 disabled:cursor-not-allowed">
  按钮文本
</button>
```

### 文章卡片
```tsx
<article className="bg-white shadow-md rounded-lg p-6 
                      hover:shadow-xl hover:-translate-y-1 
                      focus:ring-2 focus:ring-cyan-500
                      transition-all duration-300 cursor-pointer">
  <h2 className="text-xl font-semibold text-cyan-900 mb-2">
    文章标题
  </h2>
  <p className="text-gray-600 mb-4">
    文章摘要
  </p>
  <div className="text-sm text-gray-500">
    <span>👁️ 1234</span>
    <span className="ml-4">✍️ 作者</span>
  </div>
</article>
```

### 导航栏
```tsx
<nav className="bg-white shadow fixed top-0 left-0 right-0 z-50">
  <div className="max-w-7xl mx-auto px-4 py-6">
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold text-cyan-900">
        健康资讯头条
      </h1>
      <div className="flex gap-4">
        <Link href="/categories" className="px-5 py-2 bg-cyan-700 text-white rounded-lg 
                                        hover:bg-cyan-800 focus:ring-2 focus:ring-cyan-500 
                                        transition-colors duration-200">
          分类浏览
        </Link>
        <Link href="/search" className="px-5 py-2 bg-emerald-600 text-white rounded-lg 
                                      hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500 
                                      transition-colors duration-200">
          搜索
        </Link>
      </div>
    </div>
  </div>
</nav>
```

### 输入框
```tsx
<input type="text" 
       className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg 
                  focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500 
                  transition-colors duration-200"
       placeholder="搜索文章..."
       aria-label="搜索文章" />
```

---

## 📚 参考资料

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Tailwind CSS Accessibility](https://tailwindcss.com/docs/screen-readers)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Google Fonts - Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC)
