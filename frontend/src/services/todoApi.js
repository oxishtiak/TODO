import axios from "axios";

// All API URLs are defined here so components never hardcode endpoints.
const API_BASE_URL = "http://127.0.0.1:8000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export const getTodos = async () => {
  const response = await apiClient.get("/todos/");
  return response.data;
};

export const createTodo = async (todoData) => {
  const response = await apiClient.post("/todos/", todoData);
  return response.data;
};

export const updateTodo = async (id, todoData) => {
  const response = await apiClient.patch(`/todos/${id}/`, todoData);
  return response.data;
};

export const deleteTodo = async (id) => {
  await apiClient.delete(`/todos/${id}/`);
};
