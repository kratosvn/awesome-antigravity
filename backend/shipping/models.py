from django.db import models

class ShippingMethod(models.Model):
    name = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True)
    estimated_delivery_time = models.CharField(max_length=100)

    def __str__(self):
        return self.name
