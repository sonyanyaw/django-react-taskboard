import type { Task } from "../types";
import api from "./api";

export const fetchTasks = async () => {
  try {
    const response = await api.get("api/tasks/");
    console.log("Raw API Response:", response.data);
    return response;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Error fetching tasks:', error.message);
      throw error;
    } else {
      console.error('An unexpected error occurred while fetching tasks:', error);
      throw new Error('An unexpected error occurred while fetching tasks.');
    }
  }
};

export const createTask = async (taskData: Task) => {
  try {
    const response = await api.post('api/tasks/', taskData);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
        console.error('Error creating task:', error.message);
        throw error;
     }
  }
};

export const updateTask = async (taskId: string) => {
  try {
    const response = await api.put(`api/tasks/${taskId}/`);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
        console.error(
            `Error updating task ${taskId}:`,
            error.message
        );
        throw error;
    }
  }
};

// export const updateTaskStatus = async (id, status) => {
//   try {
//     const response = await api.put(`api/tasks/${id}`);
//     return response.data;
//   } catch (error) {
//     console.error(
//       `Error updating task ${id}:`,
//       error.response?.data || error.message
//     );
//     throw error;
//   }
// };

export const updateTaskStatus = async (taskId: string, newStatus: string) => { // Возвращаем 'any'
  try {
    const updateData = { status: newStatus };

    const response = await api.patch<Task>(`api/tasks/${taskId}/`, updateData);

    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error updating task ${taskId} status:`, error.message);
      throw error;
    } else {
      console.error(`An unexpected error occurred while updating task ${taskId} status:`, error);
      throw new Error(`An unexpected error occurred while updating task ${taskId} status.`);
    }
  }
};

export const deleteTask = async (id:string) => {
  try {
    const response = await api.delete(`api/tasks/${id}/`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting task ${id}:`, error.response?.data || error.message);
    throw error;
  }
};
