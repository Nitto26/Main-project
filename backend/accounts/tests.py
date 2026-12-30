"""Tests for accounts registration, JWT login, refresh, and current user."""

from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import StudentProfile, User


class AuthFlowTests(APITestCase):
    """Verify core authentication endpoints and student-only registration."""

    def setUp(self):
        self.register_url = reverse("auth-register")
        self.login_url = reverse("auth-login")
        self.refresh_url = reverse("auth-refresh")
        self.me_url = reverse("auth-me")
        self.valid_payload = {
            "username": "student1",
            "email": "student1@example.com",
            "password": "StrongPassword123!",
            "full_name": "Test Student",
            "phone": "9876543210",
            "department": "Computer Science",
            "admission_year": 2026,
        }

    def test_public_registration_creates_student_and_profile(self):
        response = self.client.post(self.register_url, self.valid_payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["role"], User.Role.STUDENT)
        self.assertIn("student_id", response.data["student_profile"])

        user = User.objects.get(username="student1")
        self.assertEqual(user.role, User.Role.STUDENT)
        self.assertTrue(StudentProfile.objects.filter(user=user).exists())

    def test_public_registration_rejects_non_student_role(self):
        payload = {**self.valid_payload, "role": User.Role.SUPER_ADMIN}
        response = self.client.post(self.register_url, payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertFalse(User.objects.filter(username="student1").exists())

    def test_login_refresh_and_current_user(self):
        self.client.post(self.register_url, self.valid_payload, format="json")

        login_res = self.client.post(
            self.login_url,
            {"username": "student1", "password": "StrongPassword123!"},
            format="json",
        )
        self.assertEqual(login_res.status_code, status.HTTP_200_OK)
        self.assertIn("access", login_res.data)
        self.assertIn("refresh", login_res.data)

        # Unauthenticated /me/ fails
        unauth_res = self.client.get(self.me_url)
        self.assertEqual(unauth_res.status_code, status.HTTP_401_UNAUTHORIZED)

        # Authenticated /me/ succeeds
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_res.data['access']}")
        me_res = self.client.get(self.me_url)
        self.assertEqual(me_res.status_code, status.HTTP_200_OK)
        self.assertEqual(me_res.data["username"], "student1")
        self.assertEqual(me_res.data["role"], User.Role.STUDENT)
        self.assertIsNotNone(me_res.data["student_profile"]["student_id"])

        # Refresh token works
        refresh_res = self.client.post(
            self.refresh_url,
            {"refresh": login_res.data["refresh"]},
            format="json",
        )
        self.assertEqual(refresh_res.status_code, status.HTTP_200_OK)
        self.assertIn("access", refresh_res.data)
