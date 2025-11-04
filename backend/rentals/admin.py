from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Property, PropertyImage, Review, Favorite, Message


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Admin interface for custom User model"""
    list_display = ['username', 'email', 'role', 'first_name', 'last_name', 'is_staff']
    list_filter = ['role', 'is_staff', 'is_active']
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('role', 'phone', 'profile_picture')}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('Additional Info', {'fields': ('role', 'phone')}),
    )


class PropertyImageInline(admin.TabularInline):
    """Inline admin for property images"""
    model = PropertyImage
    extra = 1


@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    """Admin interface for Property model"""
    list_display = ['name', 'landlord', 'property_type', 'price', 'location', 'is_available', 'average_rating', 'created_at']
    list_filter = ['property_type', 'is_available', 'created_at']
    search_fields = ['name', 'description', 'location']
    readonly_fields = ['created_at', 'updated_at', 'average_rating', 'review_count']
    inlines = [PropertyImageInline]
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('landlord', 'name', 'description', 'property_type')
        }),
        ('Pricing & Location', {
            'fields': ('price', 'location', 'distance_from_campus_km')
        }),
        ('Property Details', {
            'fields': ('bedrooms', 'bathrooms', 'sqft', 'amenities', 'main_image')
        }),
        ('Availability', {
            'fields': ('is_available',)
        }),
        ('Statistics', {
            'fields': ('average_rating', 'review_count', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    """Admin interface for Review model"""
    list_display = ['property', 'tenant', 'rating', 'created_at']
    list_filter = ['rating', 'created_at']
    search_fields = ['property__name', 'tenant__username', 'comment']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    """Admin interface for Favorite model"""
    list_display = ['tenant', 'property', 'created_at']
    list_filter = ['created_at']
    search_fields = ['tenant__username', 'property__name']


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    """Admin interface for Message model"""
    list_display = ['sender', 'recipient', 'subject', 'property', 'is_read', 'created_at']
    list_filter = ['is_read', 'created_at']
    search_fields = ['sender__username', 'recipient__username', 'subject', 'body']
    readonly_fields = ['created_at']
