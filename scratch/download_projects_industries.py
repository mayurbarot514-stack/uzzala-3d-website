import urllib.request
import os
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HEADERS = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

def download(url, dest):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if os.path.exists(dest) and os.path.getsize(dest) > 1000:
        print(f"Exists: {dest}")
        return True
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
            content = resp.read()
            if len(content) > 500:
                with open(dest, 'wb') as f:
                    f.write(content)
                print(f"Downloaded: {dest} ({len(content)} bytes)")
                return True
    except Exception as e:
        print(f"Error {url}: {e}")
    return False

# Download real project and gallery images
projects_to_download = {
    # Real plant gallery photos from Uzzala
    "https://www.uzzalabioenergy.com/assets/img/gallery/1.jpg": "public/images/projects/uzzala-project-jansath-muzaffarnagar.jpg",
    "https://www.uzzalabioenergy.com/assets/img/gallery/2.jpg": "public/images/projects/uzzala-project-gulbarga-pressmud.jpg",
    "https://www.uzzalabioenergy.com/assets/img/gallery/3.jpg": "public/images/projects/uzzala-project-maharashtra-cbg.jpg",
    "https://www.uzzalabioenergy.com/assets/img/gallery/4.jpg": "public/images/projects/uzzala-project-digester-erection.jpg",
    "https://www.uzzalabioenergy.com/assets/img/gallery/5.jpg": "public/images/projects/uzzala-project-piping-network.jpg",
    "https://www.uzzalabioenergy.com/assets/img/gallery/6.jpg": "public/images/projects/uzzala-project-gas-storage-balloon.jpg",
    # Real installation gallery photos from Airshuddhi
    "https://www.airshuddhi.com/assets/img/gallery/68.jpg": "public/images/projects/airshuddhi-psa-purification-gujarat.jpg",
    "https://www.airshuddhi.com/assets/img/gallery/70.jpg": "public/images/projects/airshuddhi-skid-installation-site.jpg",
    "https://www.airshuddhi.com/assets/img/gallery/72.jpg": "public/images/projects/airshuddhi-psa-nitrogen-industrial.jpg",
    "https://www.airshuddhi.com/assets/img/gallery/75.jpg": "public/images/projects/airshuddhi-h2s-scrubber-installation.jpg",
    # Industry application photos from Airshuddhi
    "https://www.airshuddhi.com/assets/img/app/1.jpg": "public/images/industries/industry-chemical.jpg",
    "https://www.airshuddhi.com/assets/img/app/2.jpg": "public/images/industries/industry-food-packaging.jpg",
    "https://www.airshuddhi.com/assets/img/app/3.jpg": "public/images/industries/industry-pharmaceutical.jpg",
    "https://www.airshuddhi.com/assets/img/app/4.jpg": "public/images/industries/industry-metallurgical.jpg",
    "https://www.airshuddhi.com/assets/img/app/5.jpg": "public/images/industries/industry-automotive-cbg.jpg",
    "https://www.airshuddhi.com/assets/img/app/6.jpg": "public/images/industries/industry-agriculture-biomass.jpg",
    "https://www.airshuddhi.com/assets/img/app/7.jpg": "public/images/industries/industry-industrial-energy.jpg",
    "https://www.airshuddhi.com/assets/img/app/8.jpg": "public/images/industries/industry-packaging.jpg",
    # Real service images from Uzzala
    "https://www.uzzalabioenergy.com/assets/img/service/CBG-Fuel.jpg": "public/images/services/service-cbg-turnkey-epc.jpg",
    "https://www.uzzalabioenergy.com/assets/img/service/CBG-Fuel1.jpg": "public/images/services/service-feasibility-planning.jpg",
    "https://www.uzzalabioenergy.com/assets/img/service/CBG-Fuel3.jpg": "public/images/services/service-plant-automation.jpg"
}

for u, p in projects_to_download.items():
    download(u, p)

print("Project and industry downloads completed!")
