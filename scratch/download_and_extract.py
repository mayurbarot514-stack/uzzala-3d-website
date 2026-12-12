import urllib.request
import re
import os
import json
import ssl
from urllib.parse import urljoin

# Bypass SSL verify if needed
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HEADERS = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

def fetch_url(url):
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=15) as res:
            return res.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return ""

def download_file(url, save_path):
    os.makedirs(os.path.dirname(save_path), exist_ok=True)
    if os.path.exists(save_path) and os.path.getsize(save_path) > 1000:
        print(f"Already exists: {save_path}")
        return True
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=20) as res:
            content = res.read()
            if len(content) > 500:
                with open(save_path, 'wb') as f:
                    f.write(content)
                print(f"Downloaded: {save_path} ({len(content)} bytes)")
                return True
            else:
                print(f"Too small / invalid: {url}")
                return False
    except Exception as e:
        print(f"Failed to download {url}: {e}")
        return False

# 1. Download real photos for Uzzala
uzzala_imgs = {
    "https://www.uzzalabioenergy.com/assets/img/logo.png": "public/images/uzzala/uzzala-logo.png",
    "https://www.uzzalabioenergy.com/assets/img/about-img.jpg": "public/images/uzzala/uzzala-about-facility.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/1.jpg": "public/images/uzzala/uzzala-cbg-plant-installation-1.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/2.jpg": "public/images/uzzala/uzzala-anaerobic-digester-tank.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/3.jpg": "public/images/uzzala/uzzala-industrial-biogas-facility.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/4.jpg": "public/images/uzzala/uzzala-biogas-piping-compressor.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/6.jpg": "public/images/uzzala/uzzala-gas-scrubbing-unit.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/7.jpg": "public/images/uzzala/uzzala-pressmud-biomass-feed.jpg",
    "https://www.uzzalabioenergy.com/assets/img/hero/8.jpg": "public/images/uzzala/uzzala-turnkey-plant-overview.jpg",
    "https://www.uzzalabioenergy.com/assets/img/homeservice/home-service1.jpg": "public/images/uzzala/uzzala-cstr-digester.jpg",
    "https://www.uzzalabioenergy.com/assets/img/homeservice/home-service2.jpg": "public/images/uzzala/uzzala-plug-flow-digester.jpg",
    "https://www.uzzalabioenergy.com/assets/img/homeservice/home-service3.jpg": "public/images/uzzala/uzzala-dry-anaerobic-digestion.jpg",
    "https://www.uzzalabioenergy.com/assets/img/homeservice/home-service4.jpg": "public/images/uzzala/uzzala-compressed-biogas-cbg.jpg",
    "https://www.uzzalabioenergy.com/assets/img/homeservice/home-service5.jpg": "public/images/uzzala/uzzala-water-scrubber.jpg",
    "https://www.uzzalabioenergy.com/assets/img/fertilizer-img1.jpg": "public/images/uzzala/uzzala-organic-bio-fertilizer.jpg"
}

# 2. Download real photos for Airshuddhi
airshuddhi_imgs = {
    "https://www.airshuddhi.com/assets/img/logo.png": "public/images/airshuddhi/airshuddhi-logo.png",
    "https://www.airshuddhi.com/assets/img/about-01.jpg": "public/images/airshuddhi/airshuddhi-engineering-team.jpg",
    "https://www.airshuddhi.com/assets/img/about-02.jpg": "public/images/airshuddhi/airshuddhi-manufacturing-plant.jpg",
    "https://www.airshuddhi.com/assets/img/product/Bio-Gas-Purification-Plant.jpg": "public/images/airshuddhi/airshuddhi-biogas-purification-plant.jpg",
    "https://www.airshuddhi.com/assets/img/product/PSA-Nitrogen-Gas-Plant.jpg": "public/images/airshuddhi/airshuddhi-psa-nitrogen-gas-plant.jpg",
    "https://www.airshuddhi.com/assets/img/product/PSA-Oxygen-Gas-Plant.jpg": "public/images/airshuddhi/airshuddhi-psa-oxygen-gas-plant.jpg",
    "https://www.airshuddhi.com/assets/img/product/H2S-Biogas-Scrubber.jpg": "public/images/airshuddhi/airshuddhi-h2s-biogas-scrubber.jpg",
    "https://www.airshuddhi.com/assets/img/product/Membrane-Biogas-Separation-Technology.jpg": "public/images/airshuddhi/airshuddhi-membrane-separation.jpg",
    "https://www.airshuddhi.com/assets/img/product/Double-Membrane-Biogas-Balloon.jpg": "public/images/airshuddhi/airshuddhi-biogas-storage-balloon.jpg",
    "https://www.airshuddhi.com/assets/img/product/CNG-Booster-Compressor.jpg": "public/images/airshuddhi/airshuddhi-cng-booster-compressor.jpg",
    "https://www.airshuddhi.com/assets/img/product/Air-Dryers-Pressure-Vessels.jpg": "public/images/airshuddhi/airshuddhi-air-dryers-pressure-vessels.jpg",
    "https://www.airshuddhi.com/assets/img/product/Carbon-Molecule-Sieve.jpg": "public/images/airshuddhi/airshuddhi-carbon-molecular-sieve.jpg",
    "https://www.airshuddhi.com/assets/img/hero/1.jpg": "public/images/airshuddhi/airshuddhi-installation-psa-skid.jpg",
    "https://www.airshuddhi.com/assets/img/hero/2.jpg": "public/images/airshuddhi/airshuddhi-gas-adsorption-towers.jpg",
    "https://www.airshuddhi.com/assets/img/hero/3.jpg": "public/images/airshuddhi/airshuddhi-industrial-control-skid.jpg",
    "https://www.airshuddhi.com/assets/img/app/1.jpg": "public/images/airshuddhi/airshuddhi-app-chemical-blanketing.jpg",
    "https://www.airshuddhi.com/assets/img/app/2.jpg": "public/images/airshuddhi/airshuddhi-app-food-packaging.jpg",
    "https://www.airshuddhi.com/assets/img/app/3.jpg": "public/images/airshuddhi/airshuddhi-app-pharmaceuticals.jpg",
    "https://www.airshuddhi.com/assets/img/app/4.jpg": "public/images/airshuddhi/airshuddhi-app-heat-treatment.jpg"
}

print("--- DOWNLOADING UZZALA REAL IMAGES ---")
for url, path in uzzala_imgs.items():
    download_file(url, path)

print("--- DOWNLOADING AIRSHUDDHI REAL IMAGES ---")
for url, path in airshuddhi_imgs.items():
    download_file(url, path)

# 3. Extract text content from key pages
print("--- EXTRACTING SUBPAGE TEXT ---")
pages_to_extract = {
    "uzzala_about": "https://www.uzzalabioenergy.com/about-us.php",
    "uzzala_cstr": "https://www.uzzalabioenergy.com/cstr-digester.php",
    "uzzala_plugflow": "https://www.uzzalabioenergy.com/plug-flow-digester.php",
    "uzzala_cbg": "https://www.uzzalabioenergy.com/compressed-biogas.php",
    "airshuddhi_about": "https://www.airshuddhi.com/about-us.php",
    "airshuddhi_psa_n2": "https://www.airshuddhi.com/psa-nitrogen-gas-plant.php",
    "airshuddhi_psa_o2": "https://www.airshuddhi.com/psa-oxygen-gas-plant.php",
    "airshuddhi_biogas_purif": "https://www.airshuddhi.com/bio-gas-purification-plant.php",
    "airshuddhi_h2s": "https://www.airshuddhi.com/h2s-biogas-scrubber.php",
}

extracted_data = {}
for key, url in pages_to_extract.items():
    html = fetch_url(url)
    # Strip scripts, styles, tags
    clean = re.sub(r'<script.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)
    clean = re.sub(r'<style.*?</style>', '', clean, flags=re.DOTALL | re.IGNORECASE)
    # Grab text in main / section / article
    paras = re.findall(r'<p[^>]*>(.*?)</p>', clean, flags=re.DOTALL | re.IGNORECASE)
    clean_paras = [re.sub(r'<[^>]+>', '', p).strip() for p in paras if len(re.sub(r'<[^>]+>', '', p).strip()) > 30]
    headings = re.findall(r'<h[1-4][^>]*>(.*?)</h[1-4]>', clean, flags=re.DOTALL | re.IGNORECASE)
    clean_headings = [re.sub(r'<[^>]+>', '', h).strip() for h in headings if len(re.sub(r'<[^>]+>', '', h).strip()) > 5]
    
    extracted_data[key] = {
        'url': url,
        'headings': clean_headings[:10],
        'paragraphs': clean_paras[:12]
    }
    print(f"Extracted {key}: {len(clean_headings)} headings, {len(clean_paras)} paragraphs")

with open('scratch/company_details.json', 'w', encoding='utf-8') as f:
    json.dump(extracted_data, f, indent=2, ensure_ascii=False)

print("ALL ASSETS & CONTENT EXTRACTION COMPLETED!")
