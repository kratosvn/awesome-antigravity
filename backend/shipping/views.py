from rest_framework import generics
from .models import ShippingMethod
from .serializers import ShippingMethodSerializer

class ShippingMethodListView(generics.ListCreateAPIView):
    queryset = ShippingMethod.objects.all()
    serializer_class = ShippingMethodSerializer
