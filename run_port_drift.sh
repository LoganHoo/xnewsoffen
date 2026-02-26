#!/bin/bash

echo "=== 端口自动漂移和配置同步工具 ==="
echo "正在执行端口检查和漂移..."

# 确保脚本可执行
chmod +x port_drift_sync.py

# 执行端口漂移和同步
python3 port_drift_sync.py

echo "\n=== 操作完成 ==="
echo "请检查输出信息，确认所有操作是否成功"
