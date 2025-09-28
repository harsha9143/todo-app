import { useContext, useRef } from "react";
import { MdAddBox } from "react-icons/md";
import { TodoItemsContext } from "../store/todo-items-store";

const AddToDo = () => {
  let nameElement = useRef();
  let dateElement = useRef();

  const { addNewItem } = useContext(TodoItemsContext);

  const handleButtonClick = (event) => {
    event.preventDefault();
    let name = nameElement.current.value;
    let date = dateElement.current.value;
    if (name === "" || date === "") {
      console.log("invalid entries");
    } else {
      addNewItem(name, date);
      nameElement.current.value = "";
      dateElement.current.value = "";
    }
  };

  return (
    <div>
      <form
        className="row items-row"
        onSubmit={(evt) => handleButtonClick(evt)}
      >
        <div className="col-6">
          <input type="text" placeholder="Enter Todo Here" ref={nameElement} />
        </div>
        <div className="col-4">
          <input type="date" ref={dateElement} />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success">
            <MdAddBox />
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddToDo;
