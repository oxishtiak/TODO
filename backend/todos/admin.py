from django.contrib import admin

from .models import Todo


@admin.register(Todo)
class TodoAdmin(admin.ModelAdmin):
    list_display = ("title", "is_completed", "created_at", "updated_at")
    list_filter = ("is_completed",)
    search_fields = ("title", "description")
    list_editable = ("is_completed",)
    readonly_fields = ("created_at", "updated_at")
