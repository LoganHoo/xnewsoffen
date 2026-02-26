# PWA 图标说明

## 图标要求

为了让 HealthPulse 应用能够作为 PWA 安装到用户设备上，需要准备以下图标文件：

### 应用图标

所有图标应该放在 `public/icons/` 目录下：

- `icon-72x72.png` - 72x72 像素
- `icon-96x96.png` - 96x96 像素
- `icon-128x128.png` - 128x128 像素
- `icon-144x144.png` - 144x144 像素
- `icon-152x152.png` - 152x152 像素
- `icon-192x192.png` - 192x192 像素
- `icon-384x384.png` - 384x384 像素
- `icon-512x512.png` - 512x512 像素

### 快捷方式图标

- `shortcut-health.png` - 96x96 像素（健康评估）
- `shortcut-articles.png` - 96x96 像素（健康文章）
- `shortcut-rumor.png` - 96x96 像素（辟谣专区）

### 截图（可选）

所有截图应该放在 `public/screenshots/` 目录下：

- `home.png` - 540x720 像素（首页）
- `articles.png` - 540x720 像素（健康文章）
- `tools.png` - 540x720 像素（健康工具）

## 图标设计建议

### 设计原则
- 使用 HealthPulse 的品牌色（绿色 #16a34a）
- 简洁、现代的设计风格
- 确保在小尺寸下仍然清晰可辨
- 使用透明背景（PNG 格式）

### 图标内容
- 可以使用心形、脉搏、医疗十字等健康相关元素
- 可以使用 "HP" 字母组合
- 可以使用抽象的健康相关图形

## 生成图标的方法

### 方法 1：使用在线工具
1. 访问 [Favicon.io](https://favicon.io/) 或 [RealFaviconGenerator](https://realfavicongenerator.net/)
2. 上传你的原始图标（建议 512x512 像素）
3. 下载生成的图标包
4. 将图标复制到 `public/icons/` 目录

### 方法 2：使用设计软件
1. 使用 Photoshop、Illustrator 或 Figma 等设计软件
2. 设计一个 512x512 像素的主图标
3. 导出为不同尺寸的 PNG 文件
4. 将图标复制到 `public/icons/` 目录

### 方法 3：使用命令行工具
如果你有 ImageMagick 或其他图像处理工具：

```bash
# 从主图标生成不同尺寸
convert icon-512x512.png -resize 72x72 icon-72x72.png
convert icon-512x512.png -resize 96x96 icon-96x96.png
convert icon-512x512.png -resize 128x128 icon-128x128.png
convert icon-512x512.png -resize 144x144 icon-144x144.png
convert icon-512x512.png -resize 152x152 icon-152x152.png
convert icon-512x512.png -resize 192x192 icon-192x192.png
convert icon-512x512.png -resize 384x384 icon-384x384.png
```

## 临时占位图标

在正式图标准备好之前，你可以使用以下方法创建临时占位图标：

### 使用 CSS 生成
创建一个简单的 SVG 图标，然后转换为 PNG：

```svg
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#16a34a"/>
  <text x="50%" y="50%" font-size="256" fill="white" text-anchor="middle" dominant-baseline="middle">HP</text>
</svg>
```

### 使用在线生成器
1. 访问 [Canva](https://www.canva.com/) 或 [Figma](https://www.figma.com/)
2. 创建一个 512x512 的画布
3. 使用绿色背景和白色文字
4. 导出为 PNG 格式

## 验证图标

生成图标后，你可以使用以下工具验证：

1. [PWA Builder](https://www.pwabuilder.com/) - 验证 PWA 配置
2. [Lighthouse](https://developers.google.com/web/tools/lighthouse) - 测试 PWA 功能
3. [Web.dev](https://web.dev/pwa/) - 检查 PWA 最佳实践

## 注意事项

1. **文件格式**：所有图标必须是 PNG 格式
2. **透明背景**：使用透明背景以适应不同主题
3. **文件大小**：尽量保持文件大小合理（通常 < 100KB）
4. **命名规范**：严格按照上述文件名命名
5. **目录结构**：确保图标放在正确的目录下

## 下一步

准备好所有图标后：

1. 将图标文件复制到 `public/icons/` 目录
2. 重新构建应用：`npm run build`
3. 测试 PWA 功能
4. 部署到生产环境

## 相关文件

- `public/manifest.json` - PWA 配置文件
- `public/sw.js` - Service Worker 文件
- `src/app/layout.tsx` - 包含 PWA 元数据和 Service Worker 注册
