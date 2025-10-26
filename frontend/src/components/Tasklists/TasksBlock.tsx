import { useState } from "react";
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import type { DragStartEvent, DragEndEvent } from "@dnd-kit/core";

import TaskItem from "./TaskItem";
import TaskList from "./TaskList";

import type { Task } from "../../types";

import "./tasksblock.scss";

interface TasksBlockProps {
  tasks: Task[];
  onTaskStatusChange: (taskId: string, newStatus: string) => void;
}

const findTask = (tasks: Task[], id: string): Task | undefined => {
  return tasks.find((task) => task.id === id);
};

function TasksBlock({ tasks, onTaskStatusChange }: TasksBlockProps) {
  // console.log(tasks);

  const groupedTasks = tasks.reduce(
    (acc: Record<string, Task[]>, task: Task) => {
      if (!acc[task.status]) {
        acc[task.status] = [];
      }
      acc[task.status].push(task);
      return acc;
    },
    {} as Record<string, Task[]>
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over && over.id && active.id) {
      const taskId = active.id as string;
      const newStatus = over.id as string;

      const validStatuses = ["todo", "in_progress", "done"];
      if (validStatuses.includes(newStatus)) {
        const currentTask = findTask(tasks, taskId);
        if (currentTask && currentTask.status !== newStatus) {
          console.log(
            `Task ${taskId} moved from ${currentTask.status} to ${newStatus}`
          );
          onTaskStatusChange(taskId, newStatus);
        }
      }
    }
  };

  const activeTask = activeId ? findTask(tasks, activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="tasks-board">
        <TaskList
          status="todo"
          tasks={groupedTasks["todo"] || []}
          title="To do"
        />
        <TaskList
          status="in_progress"
          tasks={groupedTasks["in_progress"] || []}
          title="In progress"
        />
        <TaskList
          status="done"
          tasks={groupedTasks["done"] || []}
          title="Done"
        />
      </div>
      {/* DragOverlay отображает визуальное представление перетаскиваемого элемента */}
      <DragOverlay>
        {activeTask ? <TaskItem task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}

export default TasksBlock;
