import requests
import json

# 测试简单文章重写
base_url = "http://localhost:7002"

# 测试数据
test_title = "管理压力以改善心理健康"
test_content = """压力是生活的正常部分，但过度压力会对心理和身体健康产生负面影响。在现代社会，我们每天都面临着各种各样的压力源，从工作截止日期到人际关系问题，再到经济担忧。长期处于高压状态会导致焦虑、抑郁、失眠等心理健康问题，甚至会影响身体的免疫系统和心血管健康。

管理压力的方法有很多，其中最有效的包括：

1. **冥想和深呼吸**：每天花10-15分钟进行冥想或深呼吸练习，可以帮助平静心灵，降低压力激素水平。

2. **定期运动**：体育活动是释放压力的天然方式。无论是散步、跑步、游泳还是瑜伽，运动都能促进内啡肽的释放，提升情绪。

3. **健康饮食**：均衡的饮食对于维持心理健康至关重要。避免过多的咖啡因和糖分，增加富含omega-3脂肪酸的食物。

4. **充足睡眠**：睡眠不足会加剧压力反应，形成恶性循环。成年人应该保证每晚7-9小时的高质量睡眠。

5. **社交支持**：与朋友和家人保持联系，分享感受，寻求支持。研究表明，强大的社会支持网络可以帮助人们更好地应对压力。"""

print("=" * 60)
print("测试简单文章重写")
print("=" * 60)

# 调用重写API
url = f"{base_url}/api/ai/rewrite"
payload = {
    "title": test_title,
    "content": test_content,
    "summary": "",
    "lang": "zh"
}

print(f"\n请求URL: {url}")
print(f"请求数据: {json.dumps(payload, ensure_ascii=False, indent=2)[:500]}...")

try:
    response = requests.post(url, json=payload, timeout=300)
    print(f"\n状态码: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"\n✅ 重写成功!")
        print(f"\n重写后的标题: {result.get('rewritten_title', 'N/A')}")
        content = result.get('rewritten_content', '')
        print(f"重写后的内容长度: {len(content)} 字符")
        print(f"\n重写后的内容预览:")
        print(content[:500] + "..." if len(content) > 500 else content)
    else:
        print(f"\n❌ 重写失败")
        print(f"错误信息: {response.text}")
        
except Exception as e:
    print(f"\n❌ 请求异常: {str(e)}")

print("\n" + "=" * 60)