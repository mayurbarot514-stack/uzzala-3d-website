import urllib.request
import re
import os
import json
from urllib.parse import urljoin

def inspect_site(base_url, name):
    print(f"=== {name}: {base_url} ===")
    req = urllib.request.Request(base_url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            html = response.read().decode('utf-8', errors='ignore')
            title_m = re.search(r'<title>(.*?)</title>', html, re.IGNORECASE | re.DOTALL)
            print("Title:", title_m.group(1).strip() if title_m else "No title")
            
            # Find all images
            raw_imgs = re.findall(r'<img[^>]+src=["\'](.*?)["\']', html, re.IGNORECASE)
            # Also find css background images
            bg_imgs = re.findall(r'url\(["\']?(.*?\.(?:jpg|jpeg|png|webp|svg))["\']?\)', html, re.IGNORECASE)
            
            all_imgs = set(raw_imgs + bg_imgs)
            full_imgs = [urljoin(base_url, i) for i in all_imgs if not i.startswith('data:')]
            print(f"Found {len(full_imgs)} image URLs:")
            for img in full_imgs:
                print("  IMG:", img)

            # Find internal links to scrape subpages (about, products, tech, projects)
            links = re.findall(r'<a[^>]+href=["\'](.*?)["\']', html, re.IGNORECASE)
            full_links = set([urljoin(base_url, l) for l in links if '#' not in l and 'javascript:' not in l and 'mailto:' not in l])
            subpages = [l for l in full_links if base_url.replace('https://', '').replace('http://', '').replace('www.', '').split('/')[0] in l]
            print(f"Found {len(subpages)} internal subpages:")
            for p in sorted(subpages):
                print("  PAGE:", p)
            return full_imgs, subpages
    except Exception as e:
        print("Error fetching", base_url, e)
        return [], []

os.makedirs('scratch', exist_ok=True)
u_imgs, u_pages = inspect_site('https://www.uzzalabioenergy.com/', 'UZZALA')
a_imgs, a_pages = inspect_site('https://www.airshuddhi.com/', 'AIRSHUDDHI')

with open('scratch/site_data.json', 'w') as f:
    json.dump({
        'uzzala': {'imgs': u_imgs, 'pages': u_pages},
        'airshuddhi': {'imgs': a_imgs, 'pages': a_pages}
    }, f, indent=2)
