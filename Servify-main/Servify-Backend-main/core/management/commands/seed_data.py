from django.core.management.base import BaseCommand
from core.models import ServiceCategory, Service

class Command(BaseCommand):
    help = 'Seed sample service categories and services'

    def handle(self, *args, **options):
        # Create service categories
        categories_data = [
            {
                'name': "Women's Salon & Spa",
                'services': [
                    {'name': 'Hair Cut', 'description': 'Professional hair cutting service', 'price': 500.00},
                    {'name': 'Hair Coloring', 'description': 'Professional hair coloring service', 'price': 1500.00},
                    {'name': 'Facial', 'description': 'Rejuvenating facial treatment', 'price': 800.00},
                    {'name': 'Manicure', 'description': 'Nail care and polish service', 'price': 400.00},
                ]
            },
            {
                'name': "Men's Salon & Massage",
                'services': [
                    {'name': 'Hair Cut', 'description': 'Professional men\'s haircut', 'price': 300.00},
                    {'name': 'Beard Trim', 'description': 'Professional beard trimming', 'price': 200.00},
                    {'name': 'Head Massage', 'description': 'Relaxing head massage', 'price': 600.00},
                    {'name': 'Body Massage', 'description': 'Full body massage therapy', 'price': 1200.00},
                ]
            },
            {
                'name': 'AC & Repair',
                'services': [
                    {'name': 'AC Installation', 'description': 'Professional AC installation service', 'price': 2000.00},
                    {'name': 'AC Repair', 'description': 'AC repair and maintenance', 'price': 800.00},
                    {'name': 'AC Service', 'description': 'Regular AC servicing', 'price': 500.00},
                    {'name': 'AC Gas Refill', 'description': 'AC gas refilling service', 'price': 1200.00},
                ]
            },
            {
                'name': 'Sofa And Carpet Cleaning',
                'services': [
                    {'name': 'Sofa Cleaning', 'description': 'Deep cleaning for sofas', 'price': 800.00},
                    {'name': 'Carpet Cleaning', 'description': 'Professional carpet cleaning', 'price': 600.00},
                    {'name': 'Curtain Cleaning', 'description': 'Curtain washing and cleaning', 'price': 400.00},
                    {'name': 'Mattress Cleaning', 'description': 'Mattress deep cleaning', 'price': 1000.00},
                ]
            },
            {
                'name': 'Electrician',
                'services': [
                    {'name': 'Wiring Installation', 'description': 'Electrical wiring installation', 'price': 1500.00},
                    {'name': 'Switch Repair', 'description': 'Electrical switch repair', 'price': 300.00},
                    {'name': 'Fan Installation', 'description': 'Ceiling fan installation', 'price': 400.00},
                    {'name': 'Emergency Repair', 'description': 'Emergency electrical repairs', 'price': 800.00},
                ]
            },
        ]

        for category_data in categories_data:
            category, created = ServiceCategory.objects.get_or_create(
                name=category_data['name']
            )
            
            if created:
                self.stdout.write(f'Created category: {category.name}')
            
            for service_data in category_data['services']:
                service, created = Service.objects.get_or_create(
                    name=service_data['name'],
                    category=category,
                    defaults={
                        'description': service_data['description'],
                        'price': service_data['price']
                    }
                )
                
                if created:
                    self.stdout.write(f'Created service: {service.name} in {category.name}')

        self.stdout.write(self.style.SUCCESS('Successfully seeded sample data')) 