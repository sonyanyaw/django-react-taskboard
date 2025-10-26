import { useEffect, useState } from "react";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import TasksBlock from "../../components/Tasklists/TasksBlock";
import TasksSummary from "../../components/TasksSummary/TasksSummary";
import "./home.scss";
import { fetchTasks, updateTaskStatus } from "../../services/tasksApi";

import type { Task } from "../../types";
import { fetchCategories } from "../../services/categoriesApi";

function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTasks();
    getCategories();
    console.log(tasks, tasks);
  }, []);

  // const getTasks = async() => {
  //   const data = await fetchTasks();
  //   console.log('Fetched tasks:', data);

  //   setTasks(data.data);
  // };
  const getTasks = async () => {
    try {
      const data = await fetchTasks();
      setTasks(data.data);
      console.log(data, tasks);
    } catch (err) {
      setError((err as Error).message || "Failed to fetch tasks"); // Приведение к Error для безопасности
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data.data);
      console.log(data, categories)
    } catch (err) {
      setError((err as Error).message || 'Failed to fetch categories'); // Приведение к Error для безопасности
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskStatusChange = async (taskId: string, newStatus: string) => {
    console.log(`Task ${taskId} status changed to ${newStatus}`);

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );

    try {
      await updateTaskStatus(taskId, newStatus); // Реализуй эту функцию в api.ts
      console.log(
        `Successfully updated task ${taskId} status to ${newStatus} on the server.`
      );
    } catch (error) {
      console.error(
        `Failed to update task ${taskId} status on the server:`,
        error
      );
      // откатить локальное изменение
      // setTasks(prevTasks => prevTasks.map(t => t.id === taskId ? {...t, status: previousStatus} : t));
    }
  };

  if (loading) {
    return <div className="app-container">Loading...</div>;
  }

  if (error) {
    return <div className="app-container">Error: {error}</div>;
  }

  return (
    <div className="app-container">
      <div className="home-sidebar">
        <Sidebar />
      </div>
      <div className="home-header">
        <Header categories={categories} />
      </div>
      <div className="home-body">
        <TasksSummary tasks={tasks} />
        <TasksBlock tasks={tasks} onTaskStatusChange={handleTaskStatusChange} />
      </div>
    </div>
  );
}
export default Home;
