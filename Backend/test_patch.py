import requests
import json

# Test PATCH endpoint
BASE_URL = "http://127.0.0.1:8000"

# First, get all participants
print("=== GET /participantes ===")
response = requests.get(f"{BASE_URL}/participantes/")
participants = response.json()
print(f"Total: {len(participants)} participantes")
if participants:
    first = participants[0]
    print(f"First participant: {first['nombre']} (ID: {first['id']})")
    
    # Now test PATCH on first participant
    participant_id = first['id']
    print(f"\n=== PATCH /participantes/{participant_id} ===")
    
    patch_data = {
        "nombre": "NOMBRE ACTUALIZADO TEST",
        "edad": 999
    }
    print(f"Sending: {json.dumps(patch_data)}")
    
    response = requests.patch(
        f"{BASE_URL}/participantes/{participant_id}",
        json=patch_data
    )
    print(f"Status: {response.status_code}")
    updated = response.json()
    print(f"Response: {json.dumps(updated, indent=2)}")
    
    # Now GET again to verify persistence
    print(f"\n=== GET /participantes/{participant_id} to verify ===")
    response = requests.get(f"{BASE_URL}/participantes/{participant_id}")
    print(f"Status: {response.status_code}")
    verified = response.json()
    print(f"Verified: {json.dumps(verified, indent=2)}")
