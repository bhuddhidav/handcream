import urllib.request
import urllib.parse
import re
import ssl
import json

ssl._create_default_https_context = ssl._create_unverified_context

products = [
    "L'Occitane Shea Butter Hand Cream",
    "Neutrogena Norwegian Formula Hand Cream",
    "CeraVe Therapeutic Hand Cream",
    "Kiehl's Ultimate Strength Hand Salve",
    "Aesop Resurrection Aromatique Hand Balm",
    "O'Keeffe's Working Hands",
    "Glossier Hand Cream",
    "Supergoop Handscreen SPF 40"
]

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

results = {}

for product in products:
    try:
        query = urllib.parse.quote(product + " product image amazon")
        url = f"https://html.duckduckgo.com/html/?q={query}"
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            # Extract image source from duckduckgo html
            urls = re.findall(r'img class="tile--img__img"\s+src="([^"]+)"', html)
            if urls:
                results[product] = "https:" + urls[0] if urls[0].startswith('//') else urls[0]
                print(f"Found for {product}")
            else:
                print(f"Not found for {product}")
    except Exception as e:
        print(f"Error for {product}: {e}")

with open('image_urls.json', 'w') as f:
    json.dump(results, f)
