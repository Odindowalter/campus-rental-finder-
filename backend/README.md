# Campus Rental Finder - Backend API

Django REST Framework backend for the Campus Rental Finder application.

## 🚀 Quick Start

### 1. Run the Setup Script

```bash
cd backend
./setup.sh
```

This will:

- Create a virtual environment
- Install all dependencies
- Run database migrations
- Prompt you to create a superuser
- Optionally populate sample data

### 2. Manual Setup (Alternative)

```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Populate sample data (optional)
python manage.py shell < populate_data.py

# Start server
python manage.py runserver
```

## 📡 API Endpoints

### Authentication

- `POST /api/auth/login/` - Login and receive JWT tokens
- `POST /api/auth/refresh/` - Refresh access token

### Users

- `POST /api/users/` - Register new user
- `GET /api/users/me/` - Get current user profile
- `PATCH /api/users/me/` - Update user profile

### Properties

- `GET /api/properties/` - List all properties (with filters)
- `POST /api/properties/` - Create property (landlord only)
- `GET /api/properties/{id}/` - Get property details
- `PATCH /api/properties/{id}/` - Update property (landlord only)
- `DELETE /api/properties/{id}/` - Delete property (landlord only)
- `POST /api/properties/{id}/add_review/` - Add review (tenant only)

### Reviews

- `GET /api/reviews/` - List all reviews
- `GET /api/reviews/?property={id}` - Get reviews for a property
- `DELETE /api/reviews/{id}/` - Delete own review

### Favorites

- `GET /api/favorites/` - Get user's favorites
- `POST /api/favorites/` - Add to favorites
- `DELETE /api/favorites/{id}/` - Remove from favorites
- `POST /api/favorites/toggle/` - Toggle favorite status

## 🔍 Query Parameters

### Properties Filtering

```
GET /api/properties/?search=royal&property_type=bedsitter&min_price=4000&max_price=5000&max_distance=2&amenities=WiFi&amenities=Parking
```

Available filters:

- `search` - Search in name, description, location
- `property_type` - Filter by room type (bedsitter, single_room, shared_room, 2_bedroom)
- `min_price` - Minimum price
- `max_price` - Maximum price
- `max_distance` - Maximum distance from campus (km)
- `amenities` - Filter by amenities (can be used multiple times)

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Login Flow

1. **Login:**

```bash
curl -X POST http://127.0.0.1:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "david_otieno", "password": "tenant123"}'
```

Response:

```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

2. **Use Access Token:**

```bash
curl -X GET http://127.0.0.1:8000/api/properties/ \
  -H "Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc..."
```

3. **Refresh Token:**

```bash
curl -X POST http://127.0.0.1:8000/api/auth/refresh/ \
  -H "Content-Type: application/json" \
  -d '{"refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."}'
```

## 🧪 Sample Data

After running `populate_data.py`, you'll have:

### Test Accounts

**Landlords:**

- Username: `james_kamau` | Password: `landlord123`
- Username: `grace_wanjiru` | Password: `landlord123`

**Tenants:**

- Username: `david_otieno` | Password: `tenant123`
- Username: `mary_akinyi` | Password: `tenant123`
- Username: `peter_mwangi` | Password: `tenant123`

### Sample Properties

- 6 properties across different types (bedsitter, single_room, shared_room, 2_bedroom)
- 5 reviews with ratings
- Multiple favorites

## 📝 Models

### User

- Custom user model with `tenant` and `landlord` roles
- Fields: username, email, role, first_name, last_name, phone

### Property

- name, description, property_type, price, location
- distance_from_campus_km, bedrooms, bathrooms, sqft
- amenities (JSONField), images (FileField)
- landlord (ForeignKey to User)
- average_rating (computed from reviews)

### Review

- property (ForeignKey), tenant (ForeignKey)
- rating (1-5), comment, created_at
- One review per tenant per property

### Favorite

- tenant (ForeignKey), property (ForeignKey)
- created_at

## 🛡️ Permissions

- **Public**: View properties, view reviews
- **Authenticated**: View favorites, add reviews
- **Tenant**: Can review properties, manage favorites
- **Landlord**: Can create/update/delete own properties

## 🔧 Configuration

Environment variables in `.env`:

```env
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:8080,http://localhost:5173
JWT_ACCESS_TOKEN_LIFETIME_MINUTES=60
JWT_REFRESH_TOKEN_LIFETIME_DAYS=7
```

## 📦 Dependencies

- Django 5.2.7
- djangorestframework 3.16.1
- djangorestframework-simplejwt 5.5.1
- django-cors-headers 4.9.0
- django-filter 25.2
- Pillow 12.0.0

## 🐛 Troubleshooting

### CORS Issues

If the frontend can't connect, ensure your frontend URL is in `CORS_ALLOWED_ORIGINS` in `.env`.

### Migration Errors

```bash
python manage.py makemigrations --empty rentals
python manage.py migrate --fake rentals zero
python manage.py migrate
```

### Token Expired

If you get "Token is invalid or expired", refresh your token or login again.

## 📚 Additional Resources

- [Django REST Framework Docs](https://www.django-rest-framework.org/)
- [JWT Authentication](https://django-rest-framework-simplejwt.readthedocs.io/)
- [Django CORS Headers](https://github.com/adamchainz/django-cors-headers)

## 🆘 Support

For issues or questions, please open an issue on GitHub.
