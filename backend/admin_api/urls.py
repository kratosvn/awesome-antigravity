from django.urls import path
from .views import (
    AdminProductListView, AdminProductDetailView,
    AdminOrderListView, AdminOrderDetailView,
    AdminShippingMethodListCreateView, AdminShippingMethodDetailView,
    DashboardSummaryView
)

urlpatterns = [
    path('products/', AdminProductListView.as_view(), name='admin-product-list'),
    path('products/<slug:slug>/', AdminProductDetailView.as_view(), name='admin-product-detail'),
    path('orders/', AdminOrderListView.as_view(), name='admin-order-list'),
    path('orders/<int:pk>/', AdminOrderDetailView.as_view(), name='admin-order-detail'),
    path('shipping/', AdminShippingMethodListCreateView.as_view(), name='admin-shipping-list'),
    path('shipping/<int:pk>/', AdminShippingMethodDetailView.as_view(), name='admin-shipping-detail'),
    path('dashboard/', DashboardSummaryView.as_view(), name='admin-dashboard'),
]
