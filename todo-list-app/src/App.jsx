import { useRef, useState } from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [todoList, setTodoList] = useState(["To study react"]);
  const [todo, setTodo] = useState("");

  function handleInputChange(event) {
    if (/^[a-zA-Z\s]*$/.test(event.target.value)) {
      setTodo(event.target.value);
    } else {
      toast.warn("Please enter a valid todo using letters and spaces only.");
    }
  }

  function handleAddItemBtnClick() {
    if (todo === "") {
      toast.error("Empty todo items are not allowed.");
    } else {
      setTodo("");
      setTodoList([...todoList, todo]);
    }
  }

  return (
    <>
      <div className="border border-solid p-4 m-4">
        <h2>TODO Input</h2>
        <input
          type="text"
          value={todo}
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

      <div className="border border-solid p-4 m-4">
        <h2>TODO List</h2>
        <div className="flex text-white">
          <button className="p-2 m-2  bg-teal-600 w-1/3"> All </button>
          <button className="p-2 m-2 bg-teal-600 w-1/3"> Done </button>
          <button className="p-2 m-2 bg-teal-600 w-1/3"> Todo </button>
        </div>
        {todoList.map((todoItem, index) => {
          return (
            <div
              className="border border-solid p-2 m-2 flex justify-between items-center"
              key={index}
            >
              <p className="align-center">{todoItem}</p>
              <div>
                <button className="p-2 m-2 bg-teal-600 text-white">Done</button>
                <button className="p-2 m-2 bg-teal-600 text-white">Edit</button>
                <button className="p-2 m-2 bg-teal-600 text-white">
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
