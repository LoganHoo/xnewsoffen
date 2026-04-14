#!/bin/bash

set -e

echo "============================================================"
echo "Xoffen 健康资讯平台 - 生产环境部署脚本"
echo "============================================================"

PROJECT_DIR=$(cd "$(dirname "$0")" && pwd)
cd "$PROJECT_DIR"

echo ""
echo "[1/6] 检查环境..."
if ! command -v docker &> /dev/null; then
    echo "错误: Docker 未安装"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "错误: Docker Compose 未安装"
    exit 1
fi

echo "Docker 版本: $(docker --version)"
echo "Docker Compose 版本: $(docker-compose --version)"

echo ""
echo "[2/6] 创建日志和配置目录..."
mkdir -p logs/content-service
mkdir -p logs/ai-service
mkdir -p logs/search-service
mkdir -p logs/user-service
mkdir -p nginx/ssl

echo ""
echo "[3/6] 停止旧容器..."
docker-compose -f docker-compose.prod.yml down --remove-orphans 2>/dev/null || true

echo ""
echo "[4/6] 构建镜像..."
docker-compose -f docker-compose.prod.yml build --no-cache

echo ""
echo "[5/6] 启动服务..."
docker-compose -f docker-compose.prod.yml up -d

echo ""
echo "[6/6] 等待服务启动..."
sleep 10

echo ""
echo "============================================================"
echo "部署完成！"
echo "============================================================"
echo ""
echo "服务状态:"
docker-compose -f docker-compose.prod.yml ps

echo ""
echo "访问地址:"
echo "  前端:     http://localhost:3000"
echo "  API网关:  http://localhost:5005"
echo "  内容服务: http://localhost:5007"
echo "  用户服务: http://localhost:5006"
echo "  搜索服务: http://localhost:5003"
echo "  AI服务:   http://localhost:5002"
echo ""
echo "查看日志: docker-compose -f docker-compose.prod.yml logs -f [服务名]"
echo "停止服务: docker-compose -f docker-compose.prod.yml down"
echo ""
