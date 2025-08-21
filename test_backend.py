import requests
import json

def test_api():
    base_url = "http://localhost:8000"
    
    # Test service categories
    try:
        response = requests.get(f"{base_url}/service-categories/")
        print("Service Categories Response:")
        print(f"Status: {response.status_code}")
        print(f"Data: {json.dumps(response.json(), indent=2)}")
    except Exception as e:
        print(f"Error testing service categories: {e}")
    
    print("\n" + "="*50 + "\n")
    
    # Test services
    try:
        response = requests.get(f"{base_url}/services/")
        print("Services Response:")
        print(f"Status: {response.status_code}")
        print(f"Data: {json.dumps(response.json(), indent=2)}")
    except Exception as e:
        print(f"Error testing services: {e}")

if __name__ == "__main__":
    test_api() 