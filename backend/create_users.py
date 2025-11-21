import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

def create_test_user():
    if not User.objects.filter(email='test@example.com').exists():
        User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='password123',
            first_name='Test',
            last_name='User'
        )
        print("Test user created.")
    else:
        print("Test user already exists.")

    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='adminpassword'
        )
        print("Admin user created.")
    else:
        print("Admin user already exists.")

if __name__ == '__main__':
    create_test_user()
