from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly
from rest_framework_simplejwt.views import TokenObtainPairView
from django_filters.rest_framework import DjangoFilterBackend
from django.contrib.auth import get_user_model
from .models import Property, Review, Favorite, Message
from .serializers import (
    UserSerializer, UserProfileSerializer, PropertySerializer,
    PropertyListSerializer, ReviewSerializer, FavoriteSerializer,
    MessageSerializer
)
from .permissions import IsLandlordOrReadOnly, IsTenantOrReadOnly, IsOwnerOrReadOnly

User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    """
    ViewSet for user registration and profile management
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    
    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAuthenticated()]
    
    @action(detail=False, methods=['get', 'put', 'patch'])
    def me(self, request):
        """Get or update current user's profile"""
        if request.method == 'GET':
            serializer = UserProfileSerializer(request.user)
            return Response(serializer.data)
        else:
            serializer = UserProfileSerializer(request.user, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data)


class PropertyViewSet(viewsets.ModelViewSet):
    """
    ViewSet for property CRUD operations
    """
    queryset = Property.objects.all()
    permission_classes = [IsAuthenticatedOrReadOnly, IsLandlordOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['property_type', 'is_available', 'landlord']
    search_fields = ['name', 'description', 'location']
    ordering_fields = ['price', 'created_at', 'distance_from_campus_km']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.action == 'list':
            return PropertyListSerializer
        return PropertySerializer
    
    def get_queryset(self):
        """
        Filter properties based on query parameters
        """
        queryset = Property.objects.all()
        
        # Price range filter
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        
        # Distance filter
        max_distance = self.request.query_params.get('max_distance')
        if max_distance:
            queryset = queryset.filter(distance_from_campus_km__lte=max_distance)
        
        # Amenities filter (comma-separated)
        amenities = self.request.query_params.get('amenities')
        if amenities:
            amenity_list = amenities.split(',')
            for amenity in amenity_list:
                queryset = queryset.filter(amenities__contains=[amenity.strip()])
        
        return queryset
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated, IsTenantOrReadOnly])
    def add_review(self, request, pk=None):
        """
        Add a review to a property (tenant only)
        """
        property_obj = self.get_object()
        
        # Check if user already reviewed this property
        if Review.objects.filter(property=property_obj, tenant=request.user).exists():
            return Response(
                {'error': 'You have already reviewed this property'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(property=property_obj, tenant=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_properties(self, request):
        """
        Get properties owned by current user (landlord only)
        """
        if request.user.role != 'landlord':
            return Response(
                {'error': 'Only landlords can access this endpoint'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        properties = Property.objects.filter(landlord=request.user)
        serializer = PropertyListSerializer(properties, many=True, context={'request': request})
        return Response(serializer.data)


class ReviewViewSet(viewsets.ModelViewSet):
    """
    ViewSet for review management
    """
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['property', 'tenant', 'rating']
    ordering = ['-created_at']
    
    def get_queryset(self):
        """Filter reviews by property if provided"""
        queryset = Review.objects.all()
        property_id = self.request.query_params.get('property_id')
        if property_id:
            queryset = queryset.filter(property_id=property_id)
        return queryset


class FavoriteViewSet(viewsets.ModelViewSet):
    """
    ViewSet for favorite properties management
    """
    queryset = Favorite.objects.all()
    serializer_class = FavoriteSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Only return current user's favorites"""
        return Favorite.objects.filter(tenant=self.request.user)
    
    @action(detail=False, methods=['post'])
    def toggle(self, request):
        """
        Toggle favorite status for a property
        """
        property_id = request.data.get('property_id')
        if not property_id:
            return Response(
                {'error': 'property_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            property_obj = Property.objects.get(id=property_id)
        except Property.DoesNotExist:
            return Response(
                {'error': 'Property not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        favorite, created = Favorite.objects.get_or_create(
            tenant=request.user,
            property=property_obj
        )
        
        if not created:
            favorite.delete()
            return Response(
                {'message': 'Property removed from favorites', 'is_favorited': False},
                status=status.HTTP_200_OK
            )
        
        serializer = FavoriteSerializer(favorite)
        return Response(
            {'message': 'Property added to favorites', 'is_favorited': True, 'data': serializer.data},
            status=status.HTTP_201_CREATED
        )


class MessageViewSet(viewsets.ModelViewSet):
    """
    ViewSet for messaging between tenants and landlords
    """
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.OrderingFilter]
    ordering = ['-created_at']
    
    def get_queryset(self):
        """Return messages where user is sender or recipient"""
        return Message.objects.filter(
            sender=self.request.user
        ) | Message.objects.filter(
            recipient=self.request.user
        )
    
    @action(detail=False, methods=['get'])
    def inbox(self, request):
        """Get all messages received by current user"""
        messages = Message.objects.filter(recipient=request.user)
        serializer = MessageSerializer(messages, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def sent(self, request):
        """Get all messages sent by current user"""
        messages = Message.objects.filter(sender=request.user)
        serializer = MessageSerializer(messages, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        """Mark a message as read"""
        message = self.get_object()
        if message.recipient != request.user:
            return Response(
                {'error': 'You can only mark your own messages as read'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        message.is_read = True
        message.save()
        return Response({'message': 'Message marked as read'})
