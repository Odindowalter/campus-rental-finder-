#!/bin/bash

# ========================================
# Campus Rental Finder - Backend Setup
# ========================================

echo "🏠 Setting up Campus Rental Finder Backend..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Navigate to backend directory
cd "$(dirname "$0")"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo -e "${BLUE}📦 Creating virtual environment...${NC}"
    python3 -m venv venv
fi

# Activate virtual environment
echo -e "${BLUE}🔌 Activating virtual environment...${NC}"
source venv/bin/activate

# Install dependencies
echo -e "${BLUE}⬇️  Installing dependencies...${NC}"
pip install --upgrade pip
pip install django djangorestframework djangorestframework-simplejwt pillow django-cors-headers django-filter python-decouple

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚙️  Creating .env file...${NC}"
    cat > .env << 'EOL'
SECRET_KEY=django-insecure-change-this-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:8080,http://localhost:5173,http://localhost:8081
DATABASE_URL=sqlite:///db.sqlite3
JWT_ACCESS_TOKEN_LIFETIME_MINUTES=60
JWT_REFRESH_TOKEN_LIFETIME_DAYS=7
EOL
fi

# Run migrations
echo -e "${BLUE}🗄️  Running migrations...${NC}"
python manage.py makemigrations
python manage.py migrate

# Create media directory
echo -e "${BLUE}📁 Creating media directory...${NC}"
mkdir -p media/property_images

# Ask if user wants to create superuser
echo ""
read -p "Do you want to create a superuser? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    python manage.py createsuperuser
fi

# Ask if user wants to populate sample data
echo ""
read -p "Do you want to populate sample data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    if [ -f "populate_data.py" ]; then
        echo -e "${BLUE}📊 Populating sample data...${NC}"
        python manage.py shell < populate_data.py
    else
        echo -e "${YELLOW}⚠️  populate_data.py not found. Skipping...${NC}"
    fi
fi

echo ""
echo -e "${GREEN}✅ Backend setup complete!${NC}"
echo ""
echo -e "${BLUE}To start the development server:${NC}"
echo "  cd backend"
echo "  source venv/bin/activate"
echo "  python manage.py runserver"
echo ""
echo -e "${BLUE}API will be available at:${NC}"
echo "  http://127.0.0.1:8000/api/"
echo ""
echo -e "${BLUE}Admin panel:${NC}"
echo "  http://127.0.0.1:8000/admin/"
echo ""
