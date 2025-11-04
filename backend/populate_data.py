"""
Campus Rental Finder - Sample Data Population Script
Run with: python manage.py shell < populate_data.py
"""

from django.contrib.auth import get_user_model
from rentals.models import Property, Review, Favorite
from decimal import Decimal

User = get_user_model()

print("🏠 Populating Campus Rental Finder Database...")
print("=" * 50)

# Create users
print("\n👥 Creating users...")

# Create landlords
landlord1, created = User.objects.get_or_create(
    username='james_kamau',
    defaults={
        'email': 'james.kamau@gmail.com',
        'role': 'landlord',
        'first_name': 'James',
        'last_name': 'Kamau',
        'phone': '+254 712 345 678'
    }
)
if created:
    landlord1.set_password('landlord123')
    landlord1.save()
    print(f"✅ Created landlord: {landlord1.username}")

landlord2, created = User.objects.get_or_create(
    username='grace_wanjiru',
    defaults={
        'email': 'grace.wanjiru@gmail.com',
        'role': 'landlord',
        'first_name': 'Grace',
        'last_name': 'Wanjiru',
        'phone': '+254 723 456 789'
    }
)
if created:
    landlord2.set_password('landlord123')
    landlord2.save()
    print(f"✅ Created landlord: {landlord2.username}")

# Create tenants
tenant1, created = User.objects.get_or_create(
    username='david_otieno',
    defaults={
        'email': 'david.otieno@gmail.com',
        'role': 'tenant',
        'first_name': 'David',
        'last_name': 'Otieno',
        'phone': '+254 734 567 890'
    }
)
if created:
    tenant1.set_password('tenant123')
    tenant1.save()
    print(f"✅ Created tenant: {tenant1.username}")

tenant2, created = User.objects.get_or_create(
    username='mary_akinyi',
    defaults={
        'email': 'mary.akinyi@gmail.com',
        'role': 'tenant',
        'first_name': 'Mary',
        'last_name': 'Akinyi',
        'phone': '+254 745 678 901'
    }
)
if created:
    tenant2.set_password('tenant123')
    tenant2.save()
    print(f"✅ Created tenant: {tenant2.username}")

tenant3, created = User.objects.get_or_create(
    username='peter_mwangi',
    defaults={
        'email': 'peter.mwangi@gmail.com',
        'role': 'tenant',
        'first_name': 'Peter',
        'last_name': 'Mwangi',
        'phone': '+254 756 789 012'
    }
)
if created:
    tenant3.set_password('tenant123')
    tenant3.save()
    print(f"✅ Created tenant: {tenant3.username}")

print(f"\n✅ Total users: {User.objects.count()}")

# Create properties
print("\n🏘️  Creating properties...")

properties_data = [
    {
        'name': 'Royal Palm - Studio Unit',
        'description': 'Spacious studio apartment with modern amenities. Perfect for students looking for comfort and convenience. Features include high-speed WiFi, parking, laundry facilities, and 24/7 security.',
        'property_type': 'bedsitter',
        'price': Decimal('4800.00'),
        'location': '0.5 mi from Main Campus, Westlands',
        'distance_from_campus_km': Decimal('0.8'),
        'bedrooms': 1,
        'bathrooms': 1,
        'sqft': 450,
        'amenities': ['WiFi', 'Parking', 'Laundry', 'Security'],
        'landlord': landlord1,
    },
    {
        'name': 'Kangu Heights - 2BR Apartment',
        'description': 'Luxury 2-bedroom apartment with access to gym and swimming pool. Ideal for students who want to share with a roommate. Modern kitchen, spacious living area, and stunning city views.',
        'property_type': '2_bedroom',
        'price': Decimal('5400.00'),
        'location': '1.2 mi from Main Campus, Kilimani',
        'distance_from_campus_km': Decimal('1.9'),
        'bedrooms': 2,
        'bathrooms': 2,
        'sqft': 850,
        'amenities': ['WiFi', 'Gym', 'Pool', 'Parking', 'Security'],
        'landlord': landlord1,
    },
    {
        'name': 'Royal Palm - Furnished Kitchen Unit',
        'description': 'Fully furnished single room with modern kitchen facilities. All utilities included. Perfect for students who value independence and convenience.',
        'property_type': 'single_room',
        'price': Decimal('5000.00'),
        'location': '0.3 mi from Main Campus, Westlands',
        'distance_from_campus_km': Decimal('0.5'),
        'bedrooms': 1,
        'bathrooms': 1,
        'sqft': 500,
        'amenities': ['WiFi', 'Laundry', 'Kitchen', 'Furnished'],
        'landlord': landlord1,
    },
    {
        'name': 'King and Queens - Shared Room',
        'description': 'Affordable shared accommodation perfect for students on a budget. Each room accommodates 2 students with separate beds. Common kitchen and bathroom facilities.',
        'property_type': 'shared_room',
        'price': Decimal('4500.00'),
        'location': '0.8 mi from Main Campus, Ngara',
        'distance_from_campus_km': Decimal('1.3'),
        'bedrooms': 1,
        'bathrooms': 1,
        'sqft': 300,
        'amenities': ['WiFi', 'Security', 'Water'],
        'landlord': landlord2,
    },
    {
        'name': 'Campus View - Bedsitter',
        'description': 'Cozy bedsitter with excellent campus views. Walking distance to all major campus facilities. Features include built-in wardrobe, study desk, and high-speed internet.',
        'property_type': 'bedsitter',
        'price': Decimal('4600.00'),
        'location': '0.4 mi from Main Campus, Parklands',
        'distance_from_campus_km': Decimal('0.6'),
        'bedrooms': 1,
        'bathrooms': 1,
        'sqft': 400,
        'amenities': ['WiFi', 'Security', 'Parking'],
        'landlord': landlord2,
    },
    {
        'name': 'Студент Haven - 2 Bedroom',
        'description': 'Spacious 2-bedroom apartment perfect for sharing. Modern finishes, ample storage space, and located in a quiet neighborhood close to campus.',
        'property_type': '2_bedroom',
        'price': Decimal('5500.00'),
        'location': '1.5 mi from Main Campus, Lavington',
        'distance_from_campus_km': Decimal('2.4'),
        'bedrooms': 2,
        'bathrooms': 2,
        'sqft': 900,
        'amenities': ['WiFi', 'Parking', 'Kitchen', 'Security'],
        'landlord': landlord2,
    },
]

properties = []
for data in properties_data:
    prop, created = Property.objects.get_or_create(
        name=data['name'],
        defaults=data
    )
    properties.append(prop)
    if created:
        print(f"✅ Created property: {prop.name}")

print(f"\n✅ Total properties: {Property.objects.count()}")

# Create reviews
print("\n⭐ Creating reviews...")

reviews_data = [
    {
        'property': properties[0],
        'tenant': tenant1,
        'rating': 5,
        'comment': 'Excellent place! Very clean and the landlord is very responsive. The location is perfect for campus life.'
    },
    {
        'property': properties[0],
        'tenant': tenant2,
        'rating': 4,
        'comment': 'Good value for money. The WiFi is super fast and security is tight. Only downside is the parking can get full sometimes.'
    },
    {
        'property': properties[1],
        'tenant': tenant1,
        'rating': 5,
        'comment': 'Amazing facilities! The gym and pool are well-maintained. Great for students who want luxury living.'
    },
    {
        'property': properties[2],
        'tenant': tenant3,
        'rating': 4,
        'comment': 'Nice furnished unit. The kitchen has everything you need. Would recommend to fellow students.'
    },
    {
        'property': properties[3],
        'tenant': tenant2,
        'rating': 4,
        'comment': 'Great option if you\'re on a budget. The shared facilities are clean and my roommate is cool.'
    },
]

for review_data in reviews_data:
    review, created = Review.objects.get_or_create(
        property=review_data['property'],
        tenant=review_data['tenant'],
        defaults={
            'rating': review_data['rating'],
            'comment': review_data['comment']
        }
    )
    if created:
        print(f"✅ Created review: {review.tenant.username} → {review.property.name} ({review.rating}★)")

print(f"\n✅ Total reviews: {Review.objects.count()}")

# Create favorites
print("\n❤️  Creating favorites...")

favorites_data = [
    {'tenant': tenant1, 'property': properties[0]},
    {'tenant': tenant1, 'property': properties[1]},
    {'tenant': tenant2, 'property': properties[0]},
    {'tenant': tenant2, 'property': properties[3]},
    {'tenant': tenant3, 'property': properties[2]},
]

for fav_data in favorites_data:
    favorite, created = Favorite.objects.get_or_create(
        tenant=fav_data['tenant'],
        property=fav_data['property']
    )
    if created:
        print(f"✅ Created favorite: {favorite.tenant.username} ❤️  {favorite.property.name}")

print(f"\n✅ Total favorites: {Favorite.objects.count()}")

# Print summary
print("\n" + "=" * 50)
print("🎉 Database populated successfully!")
print("=" * 50)

print("\n📊 Summary:")
print(f"  Users: {User.objects.count()}")
print(f"  Properties: {Property.objects.count()}")
print(f"  Reviews: {Review.objects.count()}")
print(f"  Favorites: {Favorite.objects.count()}")

print("\n🔐 Test Credentials:")
print("\nLandlords:")
print("  Username: james_kamau    | Password: landlord123")
print("  Username: grace_wanjiru  | Password: landlord123")
print("\nTenants:")
print("  Username: david_otieno   | Password: tenant123")
print("  Username: mary_akinyi    | Password: tenant123")
print("  Username: peter_mwangi   | Password: tenant123")

print("\n🚀 You can now:")
print("  1. Start the server: python manage.py runserver")
print("  2. Access admin panel: http://127.0.0.1:8000/admin/")
print("  3. Test API endpoints: http://127.0.0.1:8000/api/")
print("")
