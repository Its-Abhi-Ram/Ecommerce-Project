from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from admin_panel.permissions import IsAdminUser
from products.models import Product
from orders.models import Order
from rest_framework.response import Response
import csv
from django.http import HttpResponse

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_dashboard(request):
    total_orders = Order.objects.count()
    pending_orders = Order.objects.filter(status='Pending').count()
    total_revenue = sum([o.total for o in Order.objects.all()])
    total_products = Product.objects.count()
    return Response({
        "total_orders": total_orders,
        "pending_orders": pending_orders,
        "total_revenue": total_revenue,
        "total_products": total_products
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def export_orders_csv(request):
    orders = Order.objects.all()
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="orders.csv"'
    writer = csv.writer(response)
    writer.writerow(['Order ID','User','Total','Status','Created At'])
    for order in orders:
        writer.writerow([order.id, order.user.email, order.total, order.status, order.created_at])
    return response
