import { useState } from "react";

function Home() {
  const [todoItem, setTodoItem] = useState([]);

  const [inputValue, setInputValue] = useState("");

  const validateInput = (event) => {
    event.preventDefault();
    if (inputValue === "") {
      alert("🚨 The input cannot be empty 🚨");
    } else {
      setTodoItem([...todoItem, inputValue.trim()]);
      setInputValue("");
    }
  };

  const deleteTodo = (todoToBeDeleted) => {
    const newTodoList = todoItem.filter((todo) => todo !== todoToBeDeleted);
    setTodoItem(newTodoList);
  };

  return (
    <div className="wrapper">
      <header>
        <h1>todos</h1>
      </header>
      <main>
        <form onSubmit={validateInput}>
          <input
            type="text"
            name="todoInput"
            id="todoInput"
            placeholder="Add a todo"
            onChange={(e) => setInputValue(e.target.value)}
            value={inputValue}
          />
          <button type="button" onClick={validateInput}>
            Add +
          </button>
        </form>
          {todoItem.length === 0 ? (
            <p>No to-dos, add a task to do!</p>
          ) : (
			<ul className="todo-list"> {
				todoItem.map((todo, index) => {
				return (
					<li key={index} tabIndex={0}>
					{todo}
					<button
						type="button"
						className="icon hidden"
						onClick={() => deleteTodo(todo)}
					>
						<i className="fa-regular fa-trash-can"></i>
					</button>
					</li>
				);
				})}
          </ul>
		)}
      </main>
	  <footer>
		<hr />
		<p>2025 &copy; <a href="http://github.com/hereisphil" target="_blank">Phillip Cantu</a></p>
	  </footer>
    </div>
  );
}

export default Home;