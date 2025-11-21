import requests
import json

BASE_URL = 'http://127.0.0.1:8000/api/'

def verify_flow():
    session = requests.Session()

    # 1. Login
    print("1. Logging in...")
    login_data = {
        'email': 'test@example.com',
        'password': 'password123'
    }
    response = session.post(f'{BASE_URL}users/login/', json=login_data)
    if response.status_code != 200:
        print(f"Login failed: {response.status_code} {response.text}")
        return
    
    token = response.json().get('token')
    if not token:
        print("No token returned!")
        return
    
    headers = {'Authorization': f'Token {token}'}
    print(f"Login successful. Token: {token[:10]}...")

    # 2. Get Products
    print("2. Fetching products...")
    response = session.get(f'{BASE_URL}products/', headers=headers)
    if response.status_code != 200:
        print(f"Failed to fetch products: {response.status_code}")
        return
    
    data = response.json()
    if isinstance(data, dict):
        products = data.get('results', [])
    else:
        products = data
    
    if not products:
        print("No products found!")
        return
    
    product_id = products[0]['id']
    print(f"Found product: {products[0]['name']} (ID: {product_id})")

    # 3. Add to Cart
    print("3. Adding to cart...")
    cart_data = {'product_id': product_id, 'quantity': 1}
    response = session.post(f'{BASE_URL}orders/cart/', json=cart_data, headers=headers)
    if response.status_code != 200:
        print(f"Failed to add to cart: {response.status_code} {response.text}")
        return
    print("Added to cart.")

    # 4. View Cart
    print("4. Viewing cart...")
    response = session.get(f'{BASE_URL}orders/cart/', headers=headers)
    cart = response.json()
    if not cart.get('items'):
        print("Cart is empty!")
        return
    print(f"Cart items: {len(cart['items'])}")

    # 5. Checkout
    print("5. Checking out...")
    # Need shipping method
    response = session.get(f'{BASE_URL}shipping/', headers=headers)
    data = response.json()
    if isinstance(data, dict):
        shipping_methods = data.get('results', [])
    else:
        shipping_methods = data

    if not shipping_methods:
        print("No shipping methods found!")
        return
    shipping_method_id = shipping_methods[0]['id']

    order_data = {
        'shipping_address': '123 Test St',
        'shipping_method': shipping_method_id,
        'total_price': float(products[0]['price']) # Simplified, backend should calc
    }
    response = session.post(f'{BASE_URL}orders/', json=order_data, headers=headers)
    if response.status_code != 201:
        print(f"Checkout failed: {response.status_code} {response.text}")
        return
    
    order_id = response.json().get('id')
    print(f"Order placed successfully! Order ID: {order_id}")

    # 6. Verify Order History
    print("6. Verifying order history...")
    response = session.get(f'{BASE_URL}orders/', headers=headers)
    data = response.json()
    if isinstance(data, dict):
        orders = data.get('results', [])
    else:
        orders = data
    
    found = any(o['id'] == order_id for o in orders)
    if found:
        print("Order found in history.")
    else:
        print("Order NOT found in history.")

if __name__ == '__main__':
    verify_flow()
