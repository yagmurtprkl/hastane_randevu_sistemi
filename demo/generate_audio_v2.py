import requests
import json

API_KEY = "sk_2aef75ad3c2e2b85ce13ee43c7fc7bc854265936e809bda9"
VOICE_ID = "pNInz6obpgDQGcFmaJgB"
URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

try:
    with open("demo/narration_script.txt", "r") as f:
        text = f.read()

    headers = {
        "xi-api-key": API_KEY,
        "Accept": "audio/mpeg",
        "Content-Type": "application/json"
    }

    data = {
        "text": text,
        "model_id": "eleven_multilingual_v2"
    }

    response = requests.post(URL, json=data, headers=headers)

    if response.status_code == 200:
        with open("demo/narration.mp3", "wb") as f:
            f.write(response.content)
        print("Audio generated successfully: demo/narration.mp3")
    else:
        print(f"Error: {response.status_code} - {response.text}")

except Exception as e:
    print(f"An error occurred: {e}")
