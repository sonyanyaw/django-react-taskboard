import type { Task } from "../../types";
import "./taskssummary.scss";

import '../../../public/priority-icon.svg';

function TasksSummary({ tasks }: { tasks: Task[] }) {
  console.log(tasks);
  let priorityCount = 0;
  let totalCount = 0;
  let upcomingCount = 0;
  let overdueCount = 0;
  let pendingCount = 0;
  // console.log(priorityCount)
//   if (tasks) {
//     tasks.map((task) => task.priority === "medium", (priorityCount += 1));
//     tasks.map((task) => task.status !== "done", (totalCount += 1));
//     console.log("wtf", totalCount, tasks);
//   }

    if (tasks && tasks.length > 0) {
    priorityCount = tasks.filter(task => task.priority === "high").length; 

    totalCount = tasks.filter(task => task.status !== "done").length;

    upcomingCount = tasks.filter(task => task.status === "todo").length;

    const now = new Date(); 
    overdueCount = tasks.filter(task => {
      if (task.due_date) {
        const dueDate = new Date(task.due_date);
        return dueDate < now && task.status !== "done";
      }
      return false;
    }).length;

    pendingCount = tasks.filter(task => task.status === "todo").length;

    console.log("Counts calculated:", { priorityCount, totalCount, upcomingCount, overdueCount, pendingCount });
  } else {
    console.log("Tasks array is empty or undefined.");
  }

  const summaryBlocks = [
    {
      id: "priority",
      name: "Priority",
      icon: "/priority-icon.svg",
      count: `${priorityCount}/${totalCount}`,
    },
    {
      id: "upcoming",
      name: "Upcoming",
      icon: "/upcoming-icon.svg",
      count: `${upcomingCount}/${totalCount}`,
    },
    {
      id: "overdue",
      name: "Overdue",
      icon: "/overdue-icon.svg",
      count: `${overdueCount}/${totalCount}`,
    },
    {
      id: "pending",
      name: "Pending",
      icon: "/pending-icon.svg",
      count: `${pendingCount}/${totalCount}`,
    },
  ];

  const handleItemClick = (taskId: string) => {
    alert(`Clicked on ${taskId}`);
  };

  return (
    <div className="task-summary">
      <div className="tasks-summary-header">
        <h2>My Task</h2>
      </div>
      <div className="summary-blocks">
        {summaryBlocks.map((block) => (
          <div
            className={"summary-item"}
            key={block.id}
            onClick={() => handleItemClick(block.id)}
          >
            {/* Изображение (иконка) */}
            <img
              src={block.icon}
              alt={block.name}
              className="summary-item-icon"
            />
            {/* Текстовое описание */}
            <p>{block.name} Task</p>
            {/* Количество заданий */}
            <span className="summary-item-count">{block.count} Task</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TasksSummary;
