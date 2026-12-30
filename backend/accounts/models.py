"""Custom User and StudentProfile models for shared identity."""

import uuid

from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone


def generate_student_id() -> str:
    """Generate a unique permanent student ID."""
    year = timezone.now().year
    suffix = uuid.uuid4().hex[:6].upper()
    return f"STU{year}{suffix}"


class User(AbstractUser):
    """Custom user model with platform-wide role support."""

    class Role(models.TextChoices):
        STUDENT = "student", "Student"
        ADMISSION_STAFF = "admission_staff", "Admission Staff"
        PLACEMENT_ADMIN = "placement_admin", "Placement Admin"
        RECRUITER = "recruiter", "Recruiter"
        SUPER_ADMIN = "super_admin", "Super Admin"

    email = models.EmailField(unique=True)
    role = models.CharField(
        max_length=32,
        choices=Role.choices,
        default=Role.STUDENT,
    )

    def __str__(self) -> str:
        return f"{self.username} ({self.role})"


class StudentProfile(models.Model):
    """Shared student identity profile linked across all modules via student_id."""

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="student_profile",
    )
    student_id = models.CharField(
        max_length=32,
        unique=True,
        db_index=True,
        default=generate_student_id,
    )
    full_name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20, blank=True)
    department = models.CharField(max_length=100, blank=True)
    admission_year = models.PositiveIntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return f"{self.student_id} - {self.full_name}"
