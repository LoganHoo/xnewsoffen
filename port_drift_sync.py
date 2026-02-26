#!/usr/bin/env python3
import os
import socket
import yaml
import subprocess
import re

def check_port(port):
    """检查端口是否被占用"""
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(1)
    try:
        result = sock.connect_ex(('localhost', port))
        return result == 0
    finally:
        sock.close()

def find_available_port(start_port):
    """找到可用的端口"""
    port = start_port
    while port < start_port + 100:
        if not check_port(port):
            return port
        port += 1
    raise Exception(f"无法找到可用端口，从 {start_port} 开始尝试了100个端口")

def update_docker_compose():
    """更新docker-compose.yml文件，实现端口自动漂移"""
    compose_file = 'docker-compose.yml'
    
    with open(compose_file, 'r') as f:
        compose_data = yaml.safe_load(f)
    
    # 定义服务和端口映射
    services_ports = {
        'mysql': 3306,
        'redis': 6379,
        'content-service': 5001,
        'user-service': 5006,  # 注意：这里映射到5002
        'search-service': 5003,
        'recommendation-service': 5004,
        'api-gateway': 5005,
        'frontend': 3000
    }
    
    # 检查并更新端口
    for service, port in services_ports.items():
        if service in compose_data['services']:
            if 'ports' in compose_data['services'][service]:
                for i, port_map in enumerate(compose_data['services'][service]['ports']):
                    if isinstance(port_map, str):
                        host_port, container_port = port_map.split(':')
                        host_port = int(host_port)
                        container_port = int(container_port)
                        
                        # 检查主机端口是否被占用
                        if check_port(host_port):
                            new_port = find_available_port(host_port)
                            print(f"端口 {host_port} 被占用，漂移到 {new_port}")
                            compose_data['services'][service]['ports'][i] = f"{new_port}:{container_port}"
                            
                            # 如果是前端服务，更新API URL
                            if service == 'frontend':
                                if 'environment' in compose_data['services'][service]:
                                    for env_var in compose_data['services'][service]['environment']:
                                        if 'NEXT_PUBLIC_API_URL' in env_var:
                                            api_port = None
                                            if 'api-gateway' in compose_data['services']:
                                                for api_port_map in compose_data['services']['api-gateway']['ports']:
                                                    if isinstance(api_port_map, str):
                                                        api_host_port, _ = api_port_map.split(':')
                                                        api_port = api_host_port
                                                        break
                                            if api_port:
                                                compose_data['services'][service]['environment'] = [
                                                    env_var.replace('5005', api_port) if 'NEXT_PUBLIC_API_URL' in env_var else env_var
                                                    for env_var in compose_data['services'][service]['environment']
                                                ]
    
    # 保存更新后的配置
    with open(compose_file, 'w') as f:
        yaml.dump(compose_data, f, default_flow_style=False)
    
    print("✓ docker-compose.yml 已更新")

def sync_to_server():
    """同步配置到服务器"""
    server = 'hetairen@49.233.10.199'
    server_path = '/data/xoffen/xoffen'
    
    # 同步docker-compose.yml
    print("同步 docker-compose.yml 到服务器...")
    result = subprocess.run(
        ['scp', 'docker-compose.yml', f'{server}:{server_path}/'],
        capture_output=True,
        text=True
    )
    if result.returncode == 0:
        print("✓ 配置文件同步成功")
    else:
        print(f"✗ 配置文件同步失败: {result.stderr}")
        return False
    
    # 重启服务
    print("重启服务...")
    result = subprocess.run(
        ['ssh', server, f'cd {server_path} && docker-compose up -d'],
        capture_output=True,
        text=True
    )
    if result.returncode == 0:
        print("✓ 服务重启成功")
    else:
        print(f"✗ 服务重启失败: {result.stderr}")
        return False
    
    return True

def main():
    print("=== 端口自动漂移和配置同步工具 ===")
    print("1. 检查端口占用情况...")
    update_docker_compose()
    print("2. 同步配置到服务器...")
    sync_to_server()
    print("\n=== 操作完成 ===")

if __name__ == "__main__":
    main()
