import urllib.request
import re
import os
import json
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HEADERS = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

def fetch(url):
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=15) as res:
            return res.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"Error {url}: {e}")
        return ""

urls = [
    "https://www.uzzalabioenergy.com/photo-gallery.php",
    "https://www.uzzalabioenergy.com/services.php",
    "https://www.uzzalabioenergy.com/cbg-fuel.php",
    "https://www.airshuddhi.com/gallery.php",
    "https://www.airshuddhi.com/bio-gas-generation-plants.php"
]

results = {}
for u in urls:
    html = fetch(u)
    # find images
    imgs = re.findall(r'<img[^>]+src=["\'](.*?)["\']', html, re.IGNORECASE)
    # find text content
    clean = re.sub(r'<script.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)
    clean = re.sub(r'<style.*?</style>', '', clean, flags=re.DOTALL | re.IGNORECASE)
    headings = re.findall(r'<h[1-5][^>]*>(.*?)</h[1-5]>', clean, flags=re.DOTALL | re.IGNORECASE)
    headings = [re.sub(r'<[^>]+>', '', h).strip() for h in headings if len(re.sub(r'<[^>]+>', '', h).strip()) > 3]
    paras = re.findall(r'<p[^>]*>(.*?)</p>', clean, flags=re.DOTALL | re.IGNORECASE)
    paras = [re.sub(r'<[^>]+>', '', p).strip() for p in paras if len(re.sub(r'<[^>]+>', '', p).strip()) > 20]
    
    results[u] = {
        'images': imgs,
        'headings': headings[:15],
        'paras': paras[:15]
    }
    print(f"URL: {u} -> {len(imgs)} imgs, {len(headings)} headings, {len(paras)} paras")

with open('scratch/projects_services.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2, ensure_ascii=False)

print("Saved scratch/projects_services.json")
