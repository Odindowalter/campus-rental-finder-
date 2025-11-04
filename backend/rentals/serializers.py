from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from .models import Property, PropertyImage, Review, Favorite, Message

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True, required=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'password_confirm', 
                  'role', 'phone', 'first_name', 'last_name', 'profile_picture']
        extra_kwargs = {
            'password': {'write_only': True},
            'email': {'required': True}
        }
    
    def validate(self, attrs):
        if attrs.get('password') != attrs.get('password_confirm'):
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for user profile (excludes sensitive data)"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'phone', 'first_name', 'last_name', 'profile_picture']
        read_only_fields = ['id', 'username']


class PropertyImageSerializer(serializers.ModelSerializer):
    """Serializer for property images"""
    class Meta:
        model = PropertyImage
        fields = ['id', 'image', 'caption', 'uploaded_at']


class ReviewSerializer(serializers.ModelSerializer):
    """Serializer for property reviews"""
    tenant_name = serializers.CharField(source='tenant.get_full_name', read_only=True)
    tenant_username = serializers.CharField(source='tenant.username', read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'property', 'tenant', 'tenant_name', 'tenant_username', 
                  'rating', 'comment', 'created_at', 'updated_at']
        read_only_fields = ['id', 'tenant', 'created_at', 'updated_at']
    
    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Rating must be between 1 and 5")
        return value


class PropertySerializer(serializers.ModelSerializer):
    """Serializer for Property model"""
    landlord_name = serializers.CharField(source='landlord.get_full_name', read_only=True)
    landlord_email = serializers.EmailField(source='landlord.email', read_only=True)
    landlord_phone = serializers.CharField(source='landlord.phone', read_only=True)
    average_rating = serializers.ReadOnlyField()
    review_count = serializers.ReadOnlyField()
    reviews = ReviewSerializer(many=True, read_only=True)
    images = PropertyImageSerializer(many=True, read_only=True)
    is_favorited = serializers.SerializerMethodField()
    
    class Meta:
        model = Property
        fields = ['id', 'landlord', 'landlord_name', 'landlord_email', 'landlord_phone',
                  'name', 'description', 'property_type', 'price', 'location',
                  'distance_from_campus_km', 'bedrooms', 'bathrooms', 'sqft',
                  'amenities', 'main_image', 'is_available', 'average_rating',
                  'review_count', 'reviews', 'images', 'is_favorited',
                  'created_at', 'updated_at']
        read_only_fields = ['id', 'landlord', 'created_at', 'updated_at']
    
    def get_is_favorited(self, obj):
        """Check if current user has favorited this property"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return Favorite.objects.filter(tenant=request.user, property=obj).exists()
        return False
    
    def create(self, validated_data):
        """Set landlord from request user"""
        validated_data['landlord'] = self.context['request'].user
        return super().create(validated_data)


class PropertyListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for property list view"""
    landlord_name = serializers.CharField(source='landlord.get_full_name', read_only=True)
    average_rating = serializers.ReadOnlyField()
    review_count = serializers.ReadOnlyField()
    is_favorited = serializers.SerializerMethodField()
    
    class Meta:
        model = Property
        fields = ['id', 'landlord_name', 'name', 'property_type', 'price', 
                  'location', 'distance_from_campus_km', 'bedrooms', 'bathrooms',
                  'sqft', 'amenities', 'main_image', 'is_available', 
                  'average_rating', 'review_count', 'is_favorited']
    
    def get_is_favorited(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return Favorite.objects.filter(tenant=request.user, property=obj).exists()
        return False


class FavoriteSerializer(serializers.ModelSerializer):
    """Serializer for favorites"""
    property_details = PropertyListSerializer(source='property', read_only=True)
    
    class Meta:
        model = Favorite
        fields = ['id', 'tenant', 'property', 'property_details', 'created_at']
        read_only_fields = ['id', 'tenant', 'created_at']
    
    def create(self, validated_data):
        """Set tenant from request user"""
        validated_data['tenant'] = self.context['request'].user
        return super().create(validated_data)


class MessageSerializer(serializers.ModelSerializer):
    """Serializer for messages"""
    sender_name = serializers.CharField(source='sender.get_full_name', read_only=True)
    recipient_name = serializers.CharField(source='recipient.get_full_name', read_only=True)
    property_name = serializers.CharField(source='property.name', read_only=True)
    
    class Meta:
        model = Message
        fields = ['id', 'sender', 'sender_name', 'recipient', 'recipient_name',
                  'property', 'property_name', 'subject', 'body', 'is_read', 'created_at']
        read_only_fields = ['id', 'sender', 'created_at']
    
    def create(self, validated_data):
        """Set sender from request user"""
        validated_data['sender'] = self.context['request'].user
        return super().create(validated_data)
