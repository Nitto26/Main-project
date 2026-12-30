"""Shared role-based permission classes for all modules."""

from rest_framework.permissions import BasePermission

from .models import User


class HasRolePermission(BasePermission):
    """Allow access only to authenticated users with one of the allowed roles."""

    allowed_roles: tuple[str, ...] = ()

    def has_permission(self, request, view) -> bool:
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.role == User.Role.SUPER_ADMIN:
            return True
        return user.role in self.allowed_roles


class IsStudent(HasRolePermission):
    allowed_roles = (User.Role.STUDENT,)


class IsAdmissionStaff(HasRolePermission):
    allowed_roles = (User.Role.ADMISSION_STAFF,)


class IsPlacementAdmin(HasRolePermission):
    allowed_roles = (User.Role.PLACEMENT_ADMIN,)


class IsRecruiter(HasRolePermission):
    allowed_roles = (User.Role.RECRUITER,)


class IsSuperAdmin(HasRolePermission):
    allowed_roles = (User.Role.SUPER_ADMIN,)
