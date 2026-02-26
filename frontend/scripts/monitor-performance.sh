#!/bin/bash

# 页面加载速度监控脚本
# 监控页面加载速度，及时发现性能问题

set -e

echo "=== 页面加载速度监控脚本 ==="
echo "开始时间: $(date)"
echo ""

# 检查是否在正确的目录
if [ ! -f "playwright.config.ts" ]; then
    echo "错误: 请在前端项目根目录中运行此脚本"
    exit 1
fi

# 检查前端服务是否运行
echo "检查前端服务状态..."
if ! curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "警告: 前端服务未运行，尝试启动..."
    npm run dev &
    sleep 10
fi

# 创建性能监控脚本
cat > performance-monitor.js << 'EOF'
const { chromium } = require('@playwright/test');
const fs = require('fs');

async function monitorPerformance() {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    
    // 性能阈值
    const PERFORMANCE_THRESHOLDS = {
        firstContentfulPaint: 1500, // 首次内容绘制 (毫秒)
        largestContentfulPaint: 2500, // 最大内容绘制 (毫秒)
        timeToInteractive: 3000, // 可交互时间 (毫秒)
        totalBlockingTime: 300, // 总阻塞时间 (毫秒)
    };
    
    // 导航到首页
    console.log('导航到首页...');
    const startTime = Date.now();
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    const loadTime = Date.now() - startTime;
    
    console.log(`页面加载时间: ${loadTime}ms`);
    
    // 获取性能指标
    const performanceMetrics = await page.evaluate(() => {
        const performance = window.performance;
        if (!performance) {
            return null;
        }
        
        const entries = performance.getEntriesByType('navigation')[0];
        if (!entries) {
            return null;
        }
        
        return {
            domInteractive: entries.domInteractive,
            domContentLoaded: entries.domContentLoadedEventEnd,
            loadComplete: entries.loadEventEnd,
            firstPaint: performance.getEntriesByType('paint').find(p => p.name === 'first-paint')?.startTime || 0,
            firstContentfulPaint: performance.getEntriesByType('paint').find(p => p.name === 'first-contentful-paint')?.startTime || 0,
        };
    });
    
    console.log('性能指标:', JSON.stringify(performanceMetrics, null, 2));
    
    // 检查性能指标是否超过阈值
    const issues = [];
    if (loadTime > PERFORMANCE_THRESHOLDS.timeToInteractive) {
        issues.push(`页面加载时间 (${loadTime}ms) 超过阈值 (${PERFORMANCE_THRESHOLDS.timeToInteractive}ms)`);
    }
    
    if (performanceMetrics?.firstContentfulPaint > PERFORMANCE_THRESHOLDS.firstContentfulPaint) {
        issues.push(`首次内容绘制 (${performanceMetrics.firstContentfulPaint}ms) 超过阈值 (${PERFORMANCE_THRESHOLDS.firstContentfulPaint}ms)`);
    }
    
    if (performanceMetrics?.largestContentfulPaint > PERFORMANCE_THRESHOLDS.largestContentfulPaint) {
        issues.push(`最大内容绘制 (${performanceMetrics.largestContentfulPaint}ms) 超过阈值 (${PERFORMANCE_THRESHOLDS.largestContentfulPaint}ms)`);
    }
    
    // 输出结果
    console.log('\n=== 性能监控结果 ===');
    if (issues.length > 0) {
        console.log('发现性能问题:');
        issues.forEach(issue => console.log(`- ⚠️ ${issue}`));
        console.log('\n建议:');
        console.log('- 检查网络请求，减少不必要的请求');
        console.log('- 压缩和优化图片');
        console.log('- 启用代码分割和懒加载');
        console.log('- 使用缓存策略');
    } else {
        console.log('✓ 性能指标在可接受范围内');
    }
    
    // 保存性能报告
    const report = {
        timestamp: new Date().toISOString(),
        loadTime: loadTime,
        performanceMetrics: performanceMetrics,
        issues: issues,
        thresholds: PERFORMANCE_THRESHOLDS,
    };
    
    fs.writeFileSync('performance-report.json', JSON.stringify(report, null, 2));
    console.log('\n性能报告已保存到: performance-report.json');
    
    await browser.close();
}

monitorPerformance().catch(err => {
    console.error('监控失败:', err);
    process.exit(1);
});
EOF

# 运行性能监控脚本
echo "运行性能监控脚本..."
node performance-monitor.js

# 清理
rm -f performance-monitor.js

echo ""
echo "结束时间: $(date)"
echo "=== 性能监控完成 ==="
