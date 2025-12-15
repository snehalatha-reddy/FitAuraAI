
import requests
import json

url = "http://localhost:8000/profile/setup?user_id=1"
payload = {
    "age": 25,
    "gender": "male",
    "weight_kg": 75,
    "height_cm": 180,
    "diet_type": "veg",
    "activity_level": "medium",
    "sleep_hours": 8,
    "health_conditions": "None",
    "fitness_goal": "general_health"
}

try:
    response = requests.post(url, json=payload)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        print("SUCCESS: Profile setup accepted.")
    else:
        print("FAILURE: Profile setup rejected.")
except Exception as e:
    print(f"Error: {e}")
