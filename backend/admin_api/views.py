from rest_framework import generics, permissions, views, status
from rest_framework.response import Response
from django.db.models import Sum, Count
from products.models import Product
from products.serializers import ProductSerializer
from orders.models import Order
from orders.serializers import OrderSerializer
from shipping.models import ShippingMethod
from shipping.serializers import ShippingMethodSerializer
from users.models import User

class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff

class AdminProductListView(generics.ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAdminUser]

class AdminProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAdminUser]
    lookup_field = 'slug'

class AdminOrderListView(generics.ListAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAdminUser]
    filterset_fields = ['status']

class AdminOrderDetailView(generics.RetrieveUpdateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAdminUser]

class AdminShippingMethodListCreateView(generics.ListCreateAPIView):
    queryset = ShippingMethod.objects.all()
    serializer_class = ShippingMethodSerializer
    permission_classes = [IsAdminUser]

class AdminShippingMethodDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ShippingMethod.objects.all()
    serializer_class = ShippingMethodSerializer
    permission_classes = [IsAdminUser]

class DashboardSummaryView(views.APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        total_sales = Order.objects.filter(status__in=['Paid', 'Processing', 'Shipped', 'Delivered']).aggregate(Sum('total_price'))['total_price__sum'] or 0
        total_orders = Order.objects.count()
        total_products = Product.objects.count()
        total_users = User.objects.count()

        return Response({
            'total_sales': total_sales,
            'total_orders': total_orders,
            'total_products': total_products,
            'total_users': total_users,
        })
