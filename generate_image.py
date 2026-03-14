import requests
import json
import os

# API 配置 - 使用模型 endpoint ID
api_key = "b3b2ee6d-fceb-459b-bb67-cc79e3257539"
base_url = "https://ark.cn-beijing.volces.com/api/v3"
# 尝试不同的模型 endpoint 格式
model_endpoint = "seedream-4.5"  # 或者可能是 ep-xxx 格式

# 请求头
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {api_key}"
}

# 生成图片的请求数据
data = {
    "model": model_endpoint,
    "prompt": "Cute anime girl character design, chibi style, big sparkling eyes, pastel pink hair, frilly pink dress, white background, front view, full body, kawaii style, soft shading, gradient colors, digital art, high quality",
    "size": "1024x1024"
}

# 发送请求
try:
    response = requests.post(
        f"{base_url}/images/generations",
        headers=headers,
        json=data,
        timeout=120
    )
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        result = response.json()
        print("\nImage generated successfully!")
        print(json.dumps(result, indent=2, ensure_ascii=False))
        
        # 下载图片
        if 'data' in result and len(result['data']) > 0:
            image_url = result['data'][0]['url']
            print(f"\nImage URL: {image_url}")
            
            # 下载图片
            img_response = requests.get(image_url)
            if img_response.status_code == 200:
                output_path = os.path.expanduser("~/projects/dress-up-game/assets/character_base.png")
                os.makedirs(os.path.dirname(output_path), exist_ok=True)
                with open(output_path, 'wb') as f:
                    f.write(img_response.content)
                print(f"Image saved to: {output_path}")
    else:
        print(f"Error: {response.status_code}")
        print(response.text)
        
except Exception as e:
    print(f"Error: {e}")
