from users.models import User
from products.models import Product

User.objects.create_superuser(username='admin', email='admin@example.com', password='Admin@12345', role='admin')

Product.objects.create(name='Product 1', slug='product-1', category='Category A', weight=1, price=10, stock=100, description='Sample product 1')
Product.objects.create(name='Product 2', slug='product-2', category='Category B', weight=2, price=20, stock=50, description='Sample product 2')
