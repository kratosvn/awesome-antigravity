import os
import django
from decimal import Decimal

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from products.models import Category, Brand, Product, ProductImage
from shipping.models import ShippingMethod
from django.core.files.base import ContentFile

def populate():
    print("Populating database...")

    # Create Categories
    rackets_cat, _ = Category.objects.get_or_create(name='Rackets', slug='rackets', description='Professional Badminton Rackets')
    shoes_cat, _ = Category.objects.get_or_create(name='Shoes', slug='shoes', description='High performance badminton shoes')
    shuttlecocks_cat, _ = Category.objects.get_or_create(name='Shuttlecocks', slug='shuttlecocks', description='Feather and Nylon Shuttlecocks')

    # Create Brands
    yonex, _ = Brand.objects.get_or_create(name='Yonex')
    victor, _ = Brand.objects.get_or_create(name='Victor')
    lining, _ = Brand.objects.get_or_create(name='Li-Ning')

    # Create Products
    p1, _ = Product.objects.get_or_create(
        name='Yonex Astrox 99',
        slug='yonex-astrox-99',
        defaults={
            'description': 'Head heavy power racket used by Kento Momota.',
            'price': Decimal('220.00'),
            'stock': 10,
            'category': rackets_cat,
            'brand': yonex
        }
    )

    p2, _ = Product.objects.get_or_create(
        name='Victor A970NitroLite',
        slug='victor-a970',
        defaults={
            'description': 'Speed and comfort combined.',
            'price': Decimal('150.00'),
            'stock': 20,
            'category': shoes_cat,
            'brand': victor
        }
    )

    p3, _ = Product.objects.get_or_create(
        name='Aeroplane EG1130',
        slug='aeroplane-eg1130',
        defaults={
            'description': 'Premium goose feather shuttlecocks.',
            'price': Decimal('35.00'),
            'stock': 50,
            'category': shuttlecocks_cat,
            'brand': lining # Just assigning a brand
        }
    )

    # Create Shipping Methods
    ShippingMethod.objects.get_or_create(
        name='Standard Shipping',
        defaults={
            'price': Decimal('5.00'),
            'description': 'Delivery in 5-7 business days',
            'estimated_delivery_time': '5-7 days'
        }
    )

    ShippingMethod.objects.get_or_create(
        name='Express Shipping',
        defaults={
            'price': Decimal('15.00'),
            'description': 'Delivery in 1-2 business days',
            'estimated_delivery_time': '1-2 days'
        }
    )

    print("Database populated successfully!")

if __name__ == '__main__':
    populate()
