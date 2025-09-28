import { useContext } from "react";
import Item from "./Item";
import { TodoItemsContext } from "../store/todo-items-store";

const TodoItem = () => {
  const { todoItems } = useContext(TodoItemsContext);
  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <Item
          itemName={item.name}
          itemDate={item.dueDate}
          key={item.id}
          id={item.id}
        ></Item>
      ))}
    </div>
  );
};

export default TodoItem;
