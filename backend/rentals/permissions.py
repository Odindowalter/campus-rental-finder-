from rest_framework import permissions


class IsLandlordOrReadOnly(permissions.BasePermission):
    """
    Only landlords can create/edit properties.
    Everyone can view properties.
    """
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.role == 'landlord'
    
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.landlord == request.user


class IsTenantOrReadOnly(permissions.BasePermission):
    """
    Only tenants can perform certain actions (like writing reviews).
    """
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.role == 'tenant'


class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Only the owner of an object can edit/delete it.
    """
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Check if object has tenant or sender attribute
        if hasattr(obj, 'tenant'):
            return obj.tenant == request.user
        elif hasattr(obj, 'sender'):
            return obj.sender == request.user
        
        return False
