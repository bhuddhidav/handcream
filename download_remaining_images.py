import urllib.request
import urllib.parse
import re
import ssl
import sys

ssl._create_default_https_context = ssl._create_unverified_context

products = {
    "aesop.jpg": "Aesop Resurrection Aromatique Hand Balm product image",
    "okeeffes.jpg": "O'Keeffe's Working Hands hand cream product image",
    "glossier.jpg": "Glossier Hand Cream product image",
    "supergoop.jpg": "Supergoop Handscreen SPF 40 product image"
}

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.5'
}

for name, query in products.items():
    try:
        encoded_query = urllib.parse.quote(query)
        # Search using DuckDuckGo HTML
        url = f"https://html.duckduckgo.com/html/?q={encoded_query}"
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as response:
            html = response.read().decode('utf-8')
            # DuckDuckGo image extraction: look for src starting with //external or http
            urls = re.findall(r'src="([^"]+(?:jpg|jpeg|png))"', html, re.IGNORECASE)
            
            image_url = None
            for u in urls:
                if u.startswith('//'):
                    u = 'https:' + u
                elif u.startswith('/'):
                    u = 'https://html.duckduckgo.com' + u
                
                # Filter out icons and things
                if 'duckduckgo' not in u and ('jpg' in u.lower() or 'png' in u.lower() or 'jpeg' in u.lower()):
                    image_url = u
                    break
            
            if image_url:
                print(f"Downloading {name} from {image_url}")
                img_req = urllib.request.Request(image_url, headers=headers)
                with urllib.request.urlopen(img_req, timeout=10) as img_resp:
                    with open(f"images/{name}", 'wb') as f:
                        f.write(img_resp.read())
                print(f"Successfully downloaded {name}")
            else:
                print(f"Could not find image URL in search results for {name}")
    except Exception as e:
        print(f"Error for {name}: {e}")
