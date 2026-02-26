# Docker 热加载配置说明

## 概述

本项目已配置 Docker 容器热加载功能，修改代码后无需重启容器即可生效。

## 后端服务（Python Flask）

### 配置说明

所有后端服务（content-service、user-service、search-service、recommendation-service、api-gateway）都已配置热加载：

1. **docker-compose.yml 配置**：
   - 设置 `FLASK_DEBUG: 1` 环境变量启用 Flask 调试模式
   - 通过 `volumes` 挂载本地代码到容器内：
     ```yaml
     volumes:
       - ./services/content-service:/app
     ```

2. **工作原理**：
   - Flask 调试模式会自动检测文件变化并重启服务
   - 代码修改后几秒钟内即可生效

### 使用方法

1. 修改任意后端服务的代码文件（如 `app.py`、`models.py` 等）
2. 保存文件
3. 等待几秒钟，Flask 会自动重新加载
4. 测试更改是否生效

## 前端服务（Next.js）

### 配置说明

前端服务已配置热加载：

1. **Dockerfile 修改**：
   - 从生产构建模式改为开发模式
   - 使用 `npm run dev` 启动开发服务器
   - 配置 `WATCHPACK_POLLING: "true"` 环境变量启用文件监听

2. **docker-compose.yml 配置**：
   - 通过 `volumes` 挂载本地代码到容器内：
     ```yaml
     volumes:
       - ./frontend:/app
       - /app/node_modules  # 防止 node_modules 被覆盖
     ```

### 使用方法

1. 修改任意前端文件（如 `.tsx`、`.ts`、`.css` 等）
2. 保存文件
3. 浏览器会自动刷新或热更新
4. 查看更改效果

## 数据库和 Redis

- MySQL 和 Redis 数据通过 Docker volumes 持久化
- 重启容器不会丢失数据

## 服务访问地址

- 前端：http://localhost:3000
- API Gateway：http://localhost:5005
- Content Service：http://localhost:5001
- User Service：http://localhost:5002
- Search Service：http://localhost:5003
- Recommendation Service：http://localhost:5004
- MySQL：localhost:3306
- Redis：localhost:6379

## 常用命令

```bash
# 启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看服务日志
docker-compose logs -f [service-name]

# 停止所有服务
docker-compose down

# 停止并删除数据卷（谨慎使用）
docker-compose down -v

# 重建特定服务
docker-compose up -d --build [service-name]
```

## 注意事项

1. **热加载仅适用于开发环境**，生产环境应禁用
2. 修改 `package.json` 或 `requirements.txt` 后需要重建容器
3. 如果热加载不工作，尝试重启对应服务：
   ```bash
   docker-compose restart [service-name]
   ```
4. 确保有足够的磁盘空间和内存
