"""Root URL configuration for the Todo CRUD project."""

from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("todos.urls")),
]
