import { useState } from "react";
import "./App.css";
import { toast } from "react-toastify";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [todo, setTodo] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingTodoId, setEditingTodoId] = useState(null);
  const [editedTodo, setEditedTodo] = useState("");

  function handleInputChange(event) {
    setTodo({ name: event.target.value, completed: false });
  }

  function handleAddItemBtnClick() {
    if (todo.name === "") {
      toast.error("Empty todo items are not allowed.");
    } else {
      setTodo({ name: "", completed: false });
      setTodoList([...todoList, todo]);
    }
  }

  function onDeleteTodo(todoIndex) {
    console.log("Called from onDeleteTodo");
    setTodoList(todoList.filter((_, index) => index != todoIndex));
  }

  function onCompletedTodo(todoIndex) {
    setTodoList(
      todoList
        .map((todo, index) => {
          return index == todoIndex ? { ...todo, completed: true } : todo;
        })
        .sort((a, b) => Number(b.completed) - Number(a.completed)),
    );
  }

  function filteredTodoList() {
    return todoList.filter((todo) => {
      if (filter === "completed") {
        return todo.completed;
      }

      if (filter === "todo") {
        return !todo.completed;
      }

      return true; // all
    });
  }

  function handleEdit(todoItem, index) {
    setEditingTodoId(index);
    setEditedTodo(todoItem.name);
  }

  function handleCancelEdit() {
    setEditingTodoId(null);
    setEditedTodo("");
  }

  function handleConfirmEdit(todoId) {
    if (editedTodo.trim() === "") {
      toast.error("Todo item cannot be empty.");
      return;
    }

    setTodoList((prevTodoList) =>
      prevTodoList.map((todo, index) =>
        index === todoId ? { ...todo, name: editedTodo } : todo,
      ),
    );

    setEditingTodoId(null);
    setEditedTodo("");
  }

  return (
    <>
      <div className="border border-solid p-4 m-4">
        <h2>TODO Input</h2>
        <input
          type="text"
          value={todo.name}
          onChange={handleInputChange}
          className="w-full p-2 m-2 border border-solid"
          placeholder="New Todo"
        />
        <button
          className="p-2 m-2 bg-teal-600 text-white w-full"
          onClick={handleAddItemBtnClick}
        >
          Add new task
        </button>
      </div>

      {filteredTodoList().length ? (
        <div className="border border-solid p-4 m-4">
          <h2>TODO List</h2>
          <div className="flex text-white">
            <button
              className="p-2 m-2 bg-teal-600 w-1/3"
              onClick={() => setFilter("all")}
            >
              {" "}
              All{" "}
            </button>
            <button
              className="p-2 m-2 bg-teal-600 w-1/3"
              onClick={() => setFilter("completed")}
            >
              Done
            </button>
            <button
              className="p-2 m-2 bg-teal-600 w-1/3"
              onClick={() => setFilter("todo")}
            >
              Todo
            </button>
          </div>

          {filteredTodoList().map((todoItem, index) => {
            return (
              <div
                className="border border-solid p-2 m-2 flex justify-between items-center"
                key={index}
              >
                {editingTodoId === index ? (
                  <>
                    <input
                      type="text"
                      value={editedTodo}
                      onChange={(event) => setEditedTodo(event.target.value)}
                      className="border border-solid p-2 flex-1"
                    />

                    <div>
                      <button
                        className="p-2 m-2 bg-zinc-100 border border-solid rounded-lg"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>

                      <button
                        className="p-2 m-2 bg-green-600 text-white border border-solid rounded-lg"
                        onClick={() => handleConfirmEdit(index)}
                      >
                        Confirm
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p
                      className={
                        todoItem.completed ? "text-red-500 line-through" : ""
                      }
                    >
                      {todoItem.name}
                    </p>

                    <div>
                      <button
                        className="p-2 m-2 bg-green-600 text-white border border-solid rounded-lg"
                        onClick={() => onCompletedTodo(index)}
                      >
                        Done
                      </button>

                      <button
                        className="p-2 m-2 bg-zinc-100 border border-solid rounded-lg"
                        onClick={() => handleEdit(todoItem, index)}
                      >
                        Edit
                      </button>

                      <button
                        className="p-2 m-2 bg-red-600 text-white border border-solid rounded-lg"
                        onClick={() => onDeleteTodo(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <p className="text-center text-4xl font-bold text-red-500 py-8">
            No TODOs is available
          </p>
        </>
      )}
    </>
  );
}

export default App;
