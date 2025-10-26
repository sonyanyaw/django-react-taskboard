import { createTask } from "../../services/tasksApi";
import type { Category } from "../../types";
import "./taskform.scss";

interface TaskFormProps {
  categories: Category[];
  onCancel: () => void;
  onTaskCreated: () => void;
}

function TaskForm({ categories, onCancel, onTaskCreated }: TaskFormProps) {
  console.log(categories);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted (placeholder)");

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const formDataObj: Record<string, any> = {};
    for (const [key, value] of formData.entries()) {
      if (key === 'due_date' && typeof value === 'string' && value) {
        const dateObj = new Date(value);
        formDataObj[key] = dateObj.toISOString();
      } else {
        formDataObj[key] = value;
      }
    }

    console.log("Raw FormData Object:", formDataObj);
    const categoryId = formDataObj.category;

    if (!categoryId) {
      console.error("Category ID is missing or invalid.");
      return;
    }

    const selectedCategory = categories.find(cat => cat.id.toString() === categoryId);
    if (!selectedCategory) {
      console.error(`Category with ID ${categoryId} not found in the provided list.`);
      return;
    }

    const taskDataToSend = {
      title: formDataObj.title,
      description: formDataObj.description,
      category_id: parseInt(categoryId, 10), 
      priority: formDataObj.priority,
      due_date: formDataObj.due_date,
    };

    console.log("Data being sent to API:", taskDataToSend);

    try {
      const newTask = await createTask(taskDataToSend);
      console.log('Task created successfully:', newTask);
      onTaskCreated(); 
    } catch (error) {
    console.error('Error creating task:', error);
    }

    // setTimeout(() => {
    //   onTaskCreated();
    // }, 500); 
  };

  return (
    <div>
      <div className="modal-body">
        <form className="task-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="taskTitle">Title:</label>
            <input type="text" id="taskTitle" name="title" required />
          </div>
          <div>
            <label htmlFor="taskDescription">Description:</label>
            <textarea id="taskDescription" name="description"></textarea>
          </div>
          <div>
            <label htmlFor="taskCategory">Category:</label>
            <select id="taskCategory" name="category">
              {categories.map((category) => {
                console.log(category.name);
                return (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label htmlFor="taskPriority">Priority:</label>
            <select id="taskPriority" name="priority">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label htmlFor="taskDueDate">Due Date:</label>
            <input type="datetime-local" />
          </div>
          <div>
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit">Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
