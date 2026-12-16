from rest_framework import status
from rest_framework.test import APITestCase

from .models import Todo

LIST_URL = "/api/todos/"


class TodoApiTests(APITestCase):
    """Cover the required list/create/retrieve/update/delete API behaviour."""

    def test_list_todos(self):
        Todo.objects.create(title="First task")
        Todo.objects.create(title="Second task")

        response = self.client.get(LIST_URL)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)
        self.assertEqual(response.data[0]["title"], "Second task")

    def test_create_todo(self):
        response = self.client.post(
            LIST_URL,
            {"title": "New task", "description": "Details"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Todo.objects.count(), 1)
        todo = Todo.objects.get()
        self.assertEqual(todo.title, "New task")
        self.assertEqual(todo.description, "Details")
        self.assertFalse(todo.is_completed)

    def test_retrieve_single_todo(self):
        todo = Todo.objects.create(title="Single task", description="Only one")

        response = self.client.get(f"{LIST_URL}{todo.id}/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["id"], todo.id)
        self.assertEqual(response.data["title"], "Single task")

    def test_update_todo_with_put(self):
        todo = Todo.objects.create(title="Old title", description="Old details")

        response = self.client.put(
            f"{LIST_URL}{todo.id}/",
            {"title": "Updated title", "description": "Updated details", "is_completed": True},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        todo.refresh_from_db()
        self.assertEqual(todo.title, "Updated title")
        self.assertEqual(todo.description, "Updated details")
        self.assertTrue(todo.is_completed)

    def test_partially_update_completion_status_with_patch(self):
        todo = Todo.objects.create(title="Keep this title", is_completed=False)

        response = self.client.patch(
            f"{LIST_URL}{todo.id}/",
            {"is_completed": True},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        todo.refresh_from_db()
        self.assertTrue(todo.is_completed)
        self.assertEqual(todo.title, "Keep this title")

    def test_delete_todo(self):
        todo = Todo.objects.create(title="Delete me")

        response = self.client.delete(f"{LIST_URL}{todo.id}/")

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Todo.objects.count(), 0)

    def test_reject_empty_title(self):
        response = self.client.post(LIST_URL, {"title": "   "}, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("title", response.data)
        self.assertEqual(Todo.objects.count(), 0)

    def test_return_404_for_nonexistent_todo(self):
        response = self.client.get(f"{LIST_URL}99999/")

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
