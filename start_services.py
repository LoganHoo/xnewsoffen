#!/usr/bin/env python3
"""
健康资讯平台服务启动脚本

功能：
1. 启动内容服务 (Content Service)
2. 启动自动AI重写守护进程
3. 监控服务状态

使用方法：
    python start_services.py           # 启动所有服务
    python start_services.py --rewrite-only  # 仅启动AI重写服务
    python start_services.py --api-only      # 仅启动API服务
"""

import subprocess
import sys
import os
import time
import signal
import argparse
from pathlib import Path

BASE_DIR = Path('/Volumes/Xdata/workstation/xoffen')
CONTENT_SERVICE_DIR = BASE_DIR / 'services' / 'content-service'
LOGS_DIR = BASE_DIR / 'logs'

LOGS_DIR.mkdir(exist_ok=True)

processes = []


def signal_handler(sig, frame):
    """处理终止信号"""
    print('\n正在停止所有服务...')
    for p in processes:
        try:
            p.terminate()
            p.wait(timeout=5)
        except:
            p.kill()
    sys.exit(0)


signal.signal(signal.SIGINT, signal_handler)
signal.signal(signal.SIGTERM, signal_handler)


def start_content_service():
    """启动内容服务"""
    print('启动内容服务 (Content Service)...')

    env = os.environ.copy()
    env['CONTENT_SERVICE_PORT'] = '5001'
    env['PYTHONUNBUFFERED'] = '1'

    log_file = open(LOGS_DIR / 'content_service.log', 'a', encoding='utf-8')

    process = subprocess.Popen(
        [sys.executable, 'app.py'],
        cwd=CONTENT_SERVICE_DIR,
        env=env,
        stdout=log_file,
        stderr=subprocess.STDOUT,
        preexec_fn=os.setsid if os.name != 'nt' else None
    )

    processes.append(process)
    print(f'内容服务已启动 (PID: {process.pid})')
    print(f'日志文件: {LOGS_DIR / "content_service.log"}')

    time.sleep(3)

    if process.poll() is None:
        print('内容服务运行正常')
        return True
    else:
        print('内容服务启动失败')
        return False


def start_auto_rewrite_daemon():
    """启动自动AI重写守护进程"""
    print('启动自动AI重写守护进程...')

    env = os.environ.copy()
    env['PYTHONUNBUFFERED'] = '1'

    log_file = open(LOGS_DIR / 'auto_rewrite.log', 'a', encoding='utf-8')

    process = subprocess.Popen(
        [sys.executable, 'auto_rewrite.py', '--daemon', '--interval', '60'],
        cwd=CONTENT_SERVICE_DIR,
        env=env,
        stdout=log_file,
        stderr=subprocess.STDOUT,
        preexec_fn=os.setsid if os.name != 'nt' else None
    )

    processes.append(process)
    print(f'自动AI重写守护进程已启动 (PID: {process.pid})')
    print(f'日志文件: {LOGS_DIR / "auto_rewrite.log"}')

    time.sleep(2)

    if process.poll() is None:
        print('自动AI重写守护进程运行正常')
        return True
    else:
        print('自动AI重写守护进程启动失败')
        return False


def check_ai_service():
    """检查AI服务是否可用"""
    import requests
    try:
        response = requests.get(
            'http://aia.newoffen.com:11434/api/tags',
            timeout=5
        )
        if response.status_code == 200:
            print('AI服务连接正常')
            return True
    except:
        pass
    print('警告: AI服务可能不可用，重写功能将受到影响')
    return False


def main():
    parser = argparse.ArgumentParser(
        description='健康资讯平台服务启动脚本'
    )
    parser.add_argument(
        '--rewrite-only',
        action='store_true',
        help='仅启动AI重写服务'
    )
    parser.add_argument(
        '--api-only',
        action='store_true',
        help='仅启动API服务'
    )
    parser.add_argument(
        '--no-rewrite',
        action='store_true',
        help='不启动AI重写服务'
    )

    args = parser.parse_args()

    print('=' * 60)
    print('健康资讯平台服务启动')
    print('=' * 60)

    check_ai_service()
    print()

    success = True

    if args.rewrite_only:
        success = start_auto_rewrite_daemon()
    elif args.api_only:
        success = start_content_service()
    else:
        success = start_content_service()
        if success and not args.no_rewrite:
            print()
            start_auto_rewrite_daemon()

    if success:
        print()
        print('=' * 60)
        print('所有服务已启动')
        print('访问地址:')
        print('  - API文档: http://localhost:5001/api/docs')
        print('  - 管理面板: http://localhost:3000/admin')
        print()
        print('按 Ctrl+C 停止所有服务')
        print('=' * 60)

        try:
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            signal_handler(None, None)
    else:
        print('服务启动失败')
        sys.exit(1)


if __name__ == '__main__':
    main()
