import client from "./client";

// GET /tasks/all_tasks -> TaskResponseSchema[]
export const getAllTasks = async () => {
  const res = await client.get("/tasks/all_tasks");
  return res.data;
};

// GET /tasks/one_task/{task_id} -> TaskResponseSchema
export const getOneTask = async (taskId) => {
  const res = await client.get(`/tasks/one_task/${taskId}`);
  return res.data;
};

// POST /tasks/create -> TaskResponseSchema
export const createTask = async ({ title, description, is_completed = false }) => {
  const res = await client.post("/tasks/create", {
    title,
    description,
    is_completed,
  });
  return res.data;
};

// PUT /tasks/update_task/{task_id} -> TaskResponseSchema
// Note: the backend router validates the body against the full TaskSchema,
// so we always send title + description + is_completed together.
export const updateTask = async (taskId, { title, description, is_completed }) => {
  const res = await client.put(`/tasks/update_task/${taskId}`, {
    title,
    description,
    is_completed,
  });
  return res.data;
};

// DELETE /tasks/delete_task/{task_id} -> 204 No Content
export const deleteTask = async (taskId) => {
  await client.delete(`/tasks/delete_task/${taskId}`);
};
