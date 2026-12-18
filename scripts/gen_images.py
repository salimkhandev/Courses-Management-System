"""Generate course thumbnails and student avatars via Cloudflare Workers AI (Flux)."""
import base64
import os
import requests

ACCOUNT_ID = os.environ["CLOUDFLARE_ACCOUNT_ID"]
API_TOKEN = os.environ["CLOUDFLARE_API_TOKEN"]
URL = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell"
HEADERS = {"Authorization": f"Bearer {API_TOKEN}"}

BASE = os.path.join(os.path.dirname(__file__), "..", "public", "media")

IMAGES = {
    # Course thumbnails — 16:9 educational banner style
    "thumbs/fullstack.jpg": "online course thumbnail banner, modern flat illustration of a laptop showing code editor with react and node.js logos, purple and indigo gradient background, clean minimal edtech style, no text",
    "thumbs/design.jpg": "online course thumbnail banner, flat illustration of graphic design workspace with color palette, pen tool and typography specimens, pink and orange gradient background, clean minimal edtech style, no text",
    "thumbs/freelance.jpg": "online course thumbnail banner, flat illustration of a person working on laptop with upward growth chart and money symbols, green and teal gradient background, clean minimal edtech style, no text",
    "thumbs/english.jpg": "online course thumbnail banner, flat illustration of speech bubbles and a graduation cap, blue and sky gradient background, clean minimal edtech style, no text",
    # Student avatars — friendly portrait illustrations
    "avatars/ahmed.jpg": "friendly young South Asian man avatar portrait illustration, short beard, casual shirt, solid indigo background, flat vector style, head and shoulders",
    "avatars/fatima.jpg": "friendly young South Asian woman avatar portrait illustration, headscarf, warm smile, solid rose background, flat vector style, head and shoulders",
    "avatars/bilal.jpg": "friendly young South Asian man avatar portrait illustration, glasses, hoodie, solid emerald background, flat vector style, head and shoulders",
    "avatars/ayesha.jpg": "friendly young South Asian woman avatar portrait illustration, long hair, purple top, solid violet background, flat vector style, head and shoulders",
    "avatars/usman.jpg": "friendly young South Asian man avatar portrait illustration, neat hair, blue shirt, solid sky blue background, flat vector style, head and shoulders",
}


def generate(prompt: str) -> bytes:
    r = requests.post(URL, headers=HEADERS, json={"prompt": prompt}, timeout=180)
    r.raise_for_status()
    data = r.json()
    return base64.b64decode(data["result"]["image"])


def main():
    for rel, prompt in IMAGES.items():
        out = os.path.join(BASE, rel)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        print(f"generating {rel} ...", flush=True)
        img = generate(prompt)
        with open(out, "wb") as f:
            f.write(img)
        print(f"  saved {len(img) // 1024} KB", flush=True)
    print("done")


if __name__ == "__main__":
    main()
