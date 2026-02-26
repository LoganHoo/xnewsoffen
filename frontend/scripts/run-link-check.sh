#!/bin/bash

# 链接巡检脚本
# 定期运行 Playwright 链接检查脚本，确保所有链接都能正常工作

set -e

echo "=== 链接巡检脚本 ==="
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

# 运行链接检查
echo "运行链接检查..."
npx playwright test tests/e2e/links.spec.ts --reporter=line

# 检查测试结果
if [ $? -eq 0 ]; then
    echo ""
    echo "✓ 链接检查通过！所有链接正常工作。"
else
    echo ""
    echo "✗ 链接检查失败！请查看测试结果以了解详细信息。"
    echo "测试报告位于: playwright-report/index.html"
fi

echo ""
echo "结束时间: $(date)"
echo "=== 链接巡检完成 ==="
