#!/usr/bin/env python3
import socket
import subprocess
import json
from typing import Dict, Optional

DEFAULT_PORTS = {
    'mysql': 3306,
    'redis': 6379,
    'content_service': 5001,
    'user_service': 5006,
    'search_service': 5003,
    'recommendation_service': 5004,
    'api_gateway': 5005,
    'frontend': 3000,
    'admin_panel': 3001,
}

def is_port_in_use(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        try:
            s.bind(('127.0.0.1', port))
            s.listen(1)
            return False
        except OSError:
            return True

def find_available_port(start_port: int, max_attempts: int = 100) -> Optional[int]:
    for offset in range(max_attempts):
        port = start_port + offset
        if not is_port_in_use(port):
            return port
    return None

def detect_port_conflicts() -> Dict[str, Dict[str, int]]:
    conflicts = {}
    for service, default_port in DEFAULT_PORTS.items():
        if is_port_in_use(default_port):
            available_port = find_available_port(default_port)
            if available_port:
                conflicts[service] = {
                    'default': default_port,
                    'occupied': True,
                    'available': available_port
                }
            else:
                conflicts[service] = {
                    'default': default_port,
                    'occupied': True,
                    'available': None,
                    'error': 'No available port found'
                }
        else:
            conflicts[service] = {
                'default': default_port,
                'occupied': False,
                'available': default_port
            }
    return conflicts

def get_docker_port_mapping() -> Dict[str, int]:
    try:
        result = subprocess.run(
            ['docker', 'ps', '--format', '{{.Names}}\t{{.Ports}}'],
            capture_output=True,
            text=True
        )
        mappings = {}
        for line in result.stdout.split('\n'):
            if line:
                parts = line.split('\t')
                if len(parts) == 2:
                    name, ports = parts
                    if '0.0.0.0:' in ports:
                        for port_info in ports.split(','):
                            if '0.0.0.0:' in port_info:
                                host_port = port_info.split('0.0.0.0:')[1].split('->')[0]
                                mappings[name] = int(host_port)
        return mappings
    except Exception as e:
        print(f"Error getting Docker port mappings: {e}")
        return {}

def main():
    print("🔍 Detecting port conflicts...")
    print("-" * 60)
    
    conflicts = detect_port_conflicts()
    
    print(f"{'Service':<25} {'Default':<10} {'Status':<15} {'Available':<10}")
    print("-" * 60)
    
    has_conflicts = False
    for service, info in conflicts.items():
        status = "✅ Available" if not info['occupied'] else "⚠️  Occupied"
        print(f"{service:<25} {info['default']:<10} {status:<15} {info['available']:<10}")
        if info['occupied']:
            has_conflicts = True
    
    print("-" * 60)
    
    if has_conflicts:
        print("\n📝 Port drift detected. Generating port mapping...")
        port_mapping = {
            service: info['available']
            for service, info in conflicts.items()
            if info['available'] is not None
        }
        print(json.dumps(port_mapping, indent=2))
        return port_mapping
    else:
        print("\n✅ All ports are available!")
        return None

if __name__ == '__main__':
    main()
