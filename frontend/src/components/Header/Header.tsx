import { useState } from "react";
import "./header.scss";
import TaskForm from "../TaskForm/TaskForm";
import type { Category } from "../../types";

function Header({ categories }: {categories: Category[]}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateClick = () => {
    setIsModalOpen(true);
    // alert("Create Button was clicked");
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleTaskCreated = () => {
    setIsModalOpen(false);
  }

  return (
    <>
      <div className="header">
        <div className="header-search">
          <div className="search-field">
            <input type="text" />
          </div>
        </div>
        <div className="header-create">
          <button
            type="button"
            className="create-button"
            onClick={handleCreateClick}
          >
            ✨ Create new Task
          </button>
        </div>
        <div className="header-notifications"></div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          {/* Внутренний div для содержимого модального окна */}
          <div
            className="modal-content"
            onClick={
              (e) =>
                e.stopPropagation() /* Предотвращаем закрытие при клике внутри контента */
            }
          >
            <button className="modal-close-button" onClick={closeModal}>
              ×
            </button>
            <h2>Create New Task</h2>
            <TaskForm
              categories={categories}
              onCancel={closeModal}
              onTaskCreated={handleTaskCreated}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
