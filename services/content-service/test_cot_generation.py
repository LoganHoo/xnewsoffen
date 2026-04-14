import requests
import json

# 测试Chain-of-Thought内容生成
base_url = "http://localhost:7002"

# 测试数据
test_topic = "管理压力以改善心理健康"
test_content = "压力是生活的正常部分，但过度压力会对心理和身体健康产生负面影响。通过冥想、深呼吸和定期运动等技术学习管理压力，可以帮助改善整体健康。"

print("=" * 60)
print("测试 Chain-of-Thought 内容生成")
print("=" * 60)

# 调用CoT生成API
url = f"{base_url}/api/ai/generate-cot"
payload = {
    "topic": test_topic,
    "content": test_content,
    "language": "zh",
    "audience": "general",
    "style": "professional"
}

print(f"\n请求URL: {url}")
print(f"请求数据: {json.dumps(payload, ensure_ascii=False, indent=2)}")

try:
    response = requests.post(url, json=payload, timeout=300)
    print(f"\n状态码: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"\n✅ 生成成功!")
        print(f"\n生成结果:")
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"\n❌ 生成失败")
        print(f"错误信息: {response.text}")
        
except Exception as e:
    print(f"\n❌ 请求异常: {str(e)}")

print("\n" + "=" * 60)