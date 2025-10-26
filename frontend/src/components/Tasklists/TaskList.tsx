import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import type { UniqueIdentifier } from "@dnd-kit/core";

import TaskItem from "./TaskItem";

import type { Task } from "../../types";

function TaskList({
  status,
  tasks,
  title,
}: {
  status: string;
  tasks: Task[];
  title: string;
}) {
  const { setNodeRef } = useDroppable({
    id: status as UniqueIdentifier,
  });

  // const style = {
  //   backgroundColor: isOver ? 'white' : undefined,
  // };

  return (
    <div
      className={`tasks-block ${
        status === "in_progress" ? "inprogress" : status
      }`}
    >
      <div
        className={`${status === "in_progress" ? "inprogress" : status}-header`}
      >
        <h2>{title}</h2>
      </div>
      <div className={`list-block-${status}`}>
        <div
          ref={setNodeRef}
          className={`${status === "in_progress" ? "inprogress" : status}-list`}
          // style={style}
        >
          <SortableContext
            items={tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </SortableContext>
          {tasks.length === 0 && (
            <div className="empty-list-placeholder">No tasks</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskList;
