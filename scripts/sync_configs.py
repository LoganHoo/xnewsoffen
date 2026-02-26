#!/usr/bin/env python3
import os
import re
import json
from pathlib import Path
from typing import Dict

PROJECT_ROOT = Path(__file__).parent.parent
ENV_FILE = PROJECT_ROOT / '.env'
DOCKER_COMPOSE_FILE = PROJECT_ROOT / 'docker-compose.yml'
FRONTEND_ENV_FILE = PROJECT_ROOT / 'frontend' / '.env.local'
ADMIN_PANEL_ENV_FILE = PROJECT_ROOT / 'admin-panel' / '.env.local'

SERVICE_PORT_MAP = {
    'mysql': 'MYSQL_PORT',
    'redis': 'REDIS_PORT',
    'content_service': 'CONTENT_SERVICE_PORT',
    'user_service': 'USER_SERVICE_PORT',
    'search_service': 'SEARCH_SERVICE_PORT',
    'recommendation_service': 'RECOMMENDATION_SERVICE_PORT',
    'api_gateway': 'API_GATEWAY_PORT',
    'frontend': 'FRONTEND_PORT',
    'admin_panel': 'ADMIN_PANEL_PORT',
}

DOCKER_COMPOSE_PORTS = {
    'mysql': ('mysql', 3306),
    'redis': ('redis', 6379),
    'content_service': ('content-service', 5001),
    'user_service': ('user-service', 5002),
    'search_service': ('search-service', 5003),
    'recommendation_service': ('recommendation-service', 5004),
    'api_gateway': ('api-gateway', 5005),
    'frontend': ('frontend', 3000),
}

FRONTEND_API_PORTS = {
    'content_service': 'NEXT_PUBLIC_CONTENT_API_URL',
    'user_service': 'NEXT_PUBLIC_USER_API_URL',
    'search_service': 'NEXT_PUBLIC_SEARCH_API_URL',
    'recommendation_service': 'NEXT_PUBLIC_RECOMMENDATION_API_URL',
    'api_gateway': 'NEXT_PUBLIC_API_GATEWAY_URL',
}

def update_env_file(env_file: Path, port_mapping: Dict[str, int]) -> bool:
    if not env_file.exists():
        print(f"⚠️  {env_file} does not exist, skipping...")
        return False
    
    print(f"📝 Updating {env_file}...")
    
    with open(env_file, 'r') as f:
        content = f.read()
    
    updated = False
    for service, env_var in SERVICE_PORT_MAP.items():
        if service in port_mapping:
            pattern = rf'^{env_var}=\d+'
            replacement = f'{env_var}={port_mapping[service]}'
            if re.search(pattern, content, re.MULTILINE):
                content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
                updated = True
                print(f"  ✅ Updated {env_var}={port_mapping[service]}")
    
    if updated:
        with open(env_file, 'w') as f:
            f.write(content)
        return True
    return False

def update_frontend_env_file(env_file: Path, port_mapping: Dict[str, int]) -> bool:
    if not env_file.exists():
        print(f"⚠️  {env_file} does not exist, skipping...")
        return False
    
    print(f"📝 Updating {env_file}...")
    
    with open(env_file, 'r') as f:
        content = f.read()
    
    updated = False
    for service, env_var in FRONTEND_API_PORTS.items():
        if service in port_mapping:
            port = port_mapping[service]
            pattern = rf'^{env_var}=http://localhost:\d+'
            replacement = f'{env_var}=http://localhost:{port}'
            if re.search(pattern, content, re.MULTILINE):
                content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
                updated = True
                print(f"  ✅ Updated {env_var}=http://localhost:{port}")
    
    if updated:
        with open(env_file, 'w') as f:
            f.write(content)
        return True
    return False

def update_docker_compose(docker_compose_file: Path, port_mapping: Dict[str, int]) -> bool:
    if not docker_compose_file.exists():
        print(f"⚠️  {docker_compose_file} does not exist, skipping...")
        return False
    
    print(f"📝 Updating {docker_compose_file}...")
    
    with open(docker_compose_file, 'r') as f:
        content = f.read()
    
    updated = False
    for service, (container_name, internal_port) in DOCKER_COMPOSE_PORTS.items():
        if service in port_mapping:
            host_port = port_mapping[service]
            pattern = rf'"\d+:{internal_port}"'
            replacement = f'"{host_port}:{internal_port}"'
            if re.search(pattern, content):
                content = re.sub(pattern, replacement, content)
                updated = True
                print(f"  ✅ Updated {container_name}: {host_port}:{internal_port}")
    
    if updated:
        with open(docker_compose_file, 'w') as f:
            f.write(content)
        return True
    return False

def sync_configs(port_mapping: Dict[str, int]):
    print("\n🔄 Syncing configuration files...")
    print("=" * 60)
    
    updated_files = []
    
    if update_env_file(ENV_FILE, port_mapping):
        updated_files.append(str(ENV_FILE))
    
    if update_docker_compose(DOCKER_COMPOSE_FILE, port_mapping):
        updated_files.append(str(DOCKER_COMPOSE_FILE))
    
    if update_frontend_env_file(FRONTEND_ENV_FILE, port_mapping):
        updated_files.append(str(FRONTEND_ENV_FILE))
    
    if update_frontend_env_file(ADMIN_PANEL_ENV_FILE, port_mapping):
        updated_files.append(str(ADMIN_PANEL_ENV_FILE))
    
    print("=" * 60)
    
    if updated_files:
        print(f"\n✅ Updated {len(updated_files)} file(s):")
        for file in updated_files:
            print(f"  - {file}")
    else:
        print("\n⚠️  No files needed updating")
    
    print("\n📋 Final port mapping:")
    for service, port in port_mapping.items():
        print(f"  {service}: {port}")

def main():
    import sys
    if len(sys.argv) > 1:
        port_mapping_file = sys.argv[1]
        with open(port_mapping_file, 'r') as f:
            port_mapping = json.load(f)
        sync_configs(port_mapping)
    else:
        print("Usage: python sync_configs.py <port_mapping.json>")
        print("\nExample port_mapping.json:")
        print(json.dumps({
            'mysql': 3307,
            'user_service': 5006
        }, indent=2))

if __name__ == '__main__':
    main()
