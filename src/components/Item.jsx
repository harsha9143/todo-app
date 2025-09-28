import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { TodoItemsContext } from "../store/todo-items-store";

const Item = ({ itemName, itemDate, id }) => {
  const { deleteItem } = useContext(TodoItemsContext);
  return (
    <div>
      <div className="row items-row">
        <div className="col-6 todo-item">{itemName}</div>
        <div className="col-4 todo-date">{itemDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleteItem(id)}
            style={{ fontSize: "20px" }}
          >
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;
