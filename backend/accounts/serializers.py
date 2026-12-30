"""Serializers for authentication and student identity."""

from django.db import transaction
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import StudentProfile, User


class StudentProfileSerializer(serializers.ModelSerializer):
    """Serializer for student identity fields."""

    class Meta:
        model = StudentProfile
        fields = (
            "student_id",
            "full_name",
            "phone",
            "department",
            "admission_year",
        )
        read_only_fields = ("student_id",)


class UserSerializer(serializers.ModelSerializer):
    """Serializer for the current authenticated user."""

    student_profile = StudentProfileSerializer(read_only=True)

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "student_profile",
        )
        read_only_fields = fields


class RegisterSerializer(serializers.Serializer):
    """Public registration serializer. Creates student accounts only."""

    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    full_name = serializers.CharField(max_length=200)
    phone = serializers.CharField(max_length=20, required=False, allow_blank=True)
    department = serializers.CharField(max_length=100, required=False, allow_blank=True)
    admission_year = serializers.IntegerField(required=False, allow_null=True)
    role = serializers.CharField(required=False, write_only=True)

    def validate_username(self, value: str) -> str:
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("A user with this username already exists.")
        return value

    def validate_email(self, value: str) -> str:
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def validate_role(self, value: str) -> str:
        if value != User.Role.STUDENT:
            raise serializers.ValidationError(
                "Public registration is restricted to student accounts only."
            )
        return value

    @transaction.atomic
    def create(self, validated_data: dict) -> User:
        validated_data.pop("role", None)
        full_name = validated_data.pop("full_name")
        phone = validated_data.pop("phone", "")
        department = validated_data.pop("department", "")
        admission_year = validated_data.pop("admission_year", None)

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            role=User.Role.STUDENT,
        )
        StudentProfile.objects.create(
            user=user,
            full_name=full_name,
            phone=phone,
            department=department,
            admission_year=admission_year,
        )
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """JWT login serializer returning tokens along with basic user metadata."""

    def validate(self, attrs: dict) -> dict:
        data = super().validate(attrs)
        data["user"] = UserSerializer(self.user).data
        return data
