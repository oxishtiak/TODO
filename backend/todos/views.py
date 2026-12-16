from rest_framework import viewsets

from .models import Todo
from .serializers import TodoSerializer


class TodoViewSet(viewsets.ModelViewSet):
    """Provide the full CRUD API for todos."""

    queryset = Todo.objects.all()
    serializer_class = TodoSerializer
