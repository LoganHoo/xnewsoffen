#!/usr/bin/env python3
import json
import subprocess
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).parent.parent
PORT_MAPPING_FILE = PROJECT_ROOT / '.port_mapping.json'

def run_port_detection():
    print("🚀 Starting port detection and drift...")
    print("=" * 60)
    
    result = subprocess.run(
        [sys.executable, 'port_detector.py'],
        cwd=PROJECT_ROOT / 'scripts',
        capture_output=True,
        text=True
    )
    
    print(result.stdout)
    
    if result.returncode != 0:
        print(f"❌ Error: {result.stderr}")
        return None
    
    try:
        lines = result.stdout.split('\n')
        json_start = None
        for i, line in enumerate(lines):
            if line.strip().startswith('{'):
                json_start = i
                break
        
        if json_start:
            json_str = '\n'.join(lines[json_start:])
            port_mapping = json.loads(json_str)
            
            if port_mapping:
                with open(PORT_MAPPING_FILE, 'w') as f:
                    json.dump(port_mapping, f, indent=2)
                print(f"\n💾 Port mapping saved to {PORT_MAPPING_FILE}")
                return port_mapping
    except json.JSONDecodeError as e:
        print(f"❌ Failed to parse port mapping: {e}")
    
    return None

def run_config_sync(port_mapping):
    print("\n🔄 Starting configuration sync...")
    print("=" * 60)
    
    result = subprocess.run(
        [sys.executable, 'sync_configs.py', str(PORT_MAPPING_FILE)],
        cwd=PROJECT_ROOT / 'scripts',
        capture_output=True,
        text=True
    )
    
    print(result.stdout)
    
    if result.returncode != 0:
        print(f"❌ Error: {result.stderr}")
        return False
    
    return True

def main():
    print("🎯 Port Auto-Drift Tool")
    print("This tool will detect port conflicts and automatically update all configuration files.\n")
    
    port_mapping = run_port_detection()
    
    if port_mapping:
        success = run_config_sync(port_mapping)
        
        if success:
            print("\n" + "=" * 60)
            print("✅ Port drift completed successfully!")
            print("=" * 60)
            print("\n📝 Next steps:")
            print("  1. Review the updated configuration files")
            print("  2. Run: docker-compose up -d")
            print("  3. Verify services are running: docker-compose ps")
            print("\n💡 Tip: Run this script whenever you encounter port conflicts!")
        else:
            print("\n❌ Configuration sync failed. Please check the errors above.")
            sys.exit(1)
    else:
        print("\n" + "=" * 60)
        print("✅ No port conflicts detected. All systems go!")
        print("=" * 60)
        print("\n📝 Next steps:")
        print("  1. Run: docker-compose up -d")
        print("  2. Verify services are running: docker-compose ps")

if __name__ == '__main__':
    main()
