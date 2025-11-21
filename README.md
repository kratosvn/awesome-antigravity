# Badminton Store Project

## Overview
This project is a full-stack e-commerce application for a badminton store, built with Django (Backend) and React (Frontend).

## Walkthrough

### Prerequisites
- Python 3.8+
- Node.js 14+
- MySQL Database

### Setup Instructions

#### 1. Database Setup
Ensure your MySQL server is running and create a database named `badminton_db`.
Update `backend/.env` with your database credentials if they differ from the default:
```env
DB_NAME=badminton_db
DB_USER=root
DB_PASSWORD=
DB_HOST=127.0.0.1
DB_PORT=3306
```

#### 2. Backend Setup
Navigate to the `backend` directory:
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt # (If you created one, otherwise dependencies are installed)
python manage.py migrate
python manage.py createsuperuser # Create admin user
python manage.py runserver
```
The backend will run at `http://127.0.0.1:8000`.

#### 3. Frontend Setup
Navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
The frontend will run at `http://localhost:5173`.

## Verification Steps

### User Flow
1.  **Register**: Go to `/register` and create a new account.
2.  **Login**: Log in with your new credentials.
3.  **Browse**: Navigate to `/products` to see the list of products.
    ![Product List](docs/product_list_1763746355498.png)
4.  **Add to Cart**: Click "Add to Cart" on a product.
5.  **Checkout**: Go to `/cart`, proceed to checkout, fill in details, and place order.
6.  **Order History**: Go to `/orders` to see your new order.

### Automated Verification
- **Backend Flow**: Run `python verify_backend.py` to verify the full user flow (Login -> Add to Cart -> Checkout) programmatically.
- **Backend Checks**: `python manage.py check` passed.
- **Frontend Build**: `npm run build` passed.
- **Data**: Database populated with `populate_db.py`.
- **Users**: Test users created with `create_users.py`.

### Fixes Implemented
- **Authentication**: Fixed an issue where the frontend was sending `Bearer` tokens instead of `Token` prefix, which caused session persistence failures. The application now correctly persists user sessions.
- **Checkout**: Fixed an issue in `OrderSerializer` to allow order creation by making the `user` field read-only.
- **Styling**: Integrated Tailwind CSS via CDN and updated the `Header` component to use utility classes.
- **Responsiveness**: Implemented mobile-first design using Tailwind CSS for `HomePage`, `ProductListPage`, `ProductDetailPage`, and `ProductCard`.

### Responsive Verification
The following screenshots demonstrate the mobile-first responsive design:

**Mobile View (375x812)**
![Home Mobile](docs/homepage_mobile_1763747496636.png)
![Products Mobile](docs/productlist_mobile_1763747497268.png)

**Desktop View (1920x1080)**
![Home Desktop](docs/homepage_desktop_1763747498152.png)
![Products Desktop](docs/productlist_desktop_1763747498787.png)

### Header Responsiveness
**Mobile Menu Closed**
![Header Closed](docs/header_mobile_closed_1763747628587.png)

**Mobile Menu Open**
![Header Open](docs/header_mobile_open_1763747635605.png)

### Mobile Layout Fix
Fixed the issue where the login form and other pages were spilling out of the screen on mobile devices by removing fixed-width containers and refactoring to responsive Tailwind classes.

**Login Page (Mobile)**
![Login Mobile Fixed](docs/login_mobile_fixed_1763747846559.png)

**Register Page (Mobile)**
![Register Mobile Fixed](docs/register_mobile_fixed_1763747847008.png)

### Known Issues
- Browser automation tools may experience rendering issues with the frontend forms, but the underlying API and logic are verified via `verify_backend.py` and manual browser testing.


### Admin Flow
1.  **Login**: Log in with the superuser account you created.
2.  **Dashboard**: Go to `/admin` to view the dashboard.
3.  **Manage**: Use the tabs to view orders and products.
4.  **Update Status**: Change an order status from "Pending" to "Shipped".

## Notes
- Images are placeholders.
- Payment is simulated.

---

## Development Task List

- [/] Project Setup & Configuration <!-- id: 0 -->
    - [/] Initialize Django Backend <!-- id: 1 -->
    - [/] Initialize React Frontend <!-- id: 2 -->
    - [/] Database Configuration (MySQL) <!-- id: 3 -->
- [/] Backend Development (Django) <!-- id: 4 -->
    - [/] User Authentication (Models, Views, URLs) <!-- id: 5 -->
    - [/] Product Management (Models, Views, URLs) <!-- id: 6 -->
    - [/] Order & Cart Management (Models, Views, URLs) <!-- id: 7 -->
    - [/] Shipping Management (Models, Views, URLs) <!-- id: 8 -->
    - [/] Admin Dashboard API <!-- id: 9 -->
- [/] Frontend Development (React) <!-- id: 10 -->
    - [/] Setup Routing & Global State <!-- id: 11 -->
    - [/] UI Components (Header, Footer, Cards) <!-- id: 12 -->
    - [/] Pages: Home, Product List, Detail <!-- id: 13 -->
    - [/] Pages: Cart, Checkout, Payment <!-- id: 14 -->
    - [/] Pages: User Profile, Orders <!-- id: 15 -->
    - [/] Pages: Admin Dashboard <!-- id: 16 -->
- [x] Integration & Verification <!-- id: 17 -->
    - [x] Connect Frontend to Backend <!-- id: 18 -->
    - [x] Verify User Flow (Register -> Buy -> Order History) <!-- id: 19 -->
    - [x] Verify Admin Flow <!-- id: 20 -->
- [x] Styling Updates <!-- id: 21 -->
    - [x] Integrate Tailwind CSS CDN <!-- id: 22 -->
