import urllib.request
import urllib.error
import ssl
import sys

ssl._create_default_https_context = ssl._create_unverified_context

images = {
    "neutrogena.jpg": "https://m.media-amazon.com/images/I/61jC8d50EAL._SL1500_.jpg", 
    "cerave.jpg": "https://m.media-amazon.com/images/I/71uA-489qZL._SL1500_.jpg",
    "kiehls.jpg": "https://m.media-amazon.com/images/I/51n20P6b%2BwL._SL1500_.jpg",
    "aesop.jpg": "https://m.media-amazon.com/images/I/71Lq-s15tPL._SL1500_.jpg",
    "okeeffes.jpg": "https://m.media-amazon.com/images/I/71x4fBts-vL._SL1500_.jpg",
    "glossier.jpg": "https://m.media-amazon.com/images/I/31W3jE0KveL.jpg",
    "supergoop.jpg": "https://m.media-amazon.com/images/I/51r5U8UXY1L._SL1500_.jpg"
}

headers = {'User-Agent': 'Mozilla/5.0'}
for name, url in images.items():
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            with open(f"images/{name}", 'wb') as f:
                f.write(response.read())
        print(f"Success: {name}")
    except Exception as e:
        print(f"Failed: {name} - {str(e)}")
