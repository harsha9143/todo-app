import { useReducer, useState } from "react";
import { TodoItemsContext } from "./todo-items-store";
import { useCallback } from "react";

const itemsReducer = (currItems, action) => {
  let newItems = currItems;
  if (action.type === "ADD_ITEM") {
    newItems = [
      ...currItems,
      {
        id: action.payload.id,
        name: action.payload.itemName,
        dueDate: action.payload.itemDate,
      },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newItems = currItems.filter((item) => item.id !== action.payload.id);
  }

  return newItems;
};

const TodoItemsContextProvider = ({ children }) => {
  let [id, setId] = useState(0);

  const [todoItems, dispatchItems] = useReducer(itemsReducer, []);

  const addNewItem = (itemName, itemDate) => {
    id++;
    setId(id);
    const addAction = {
      type: "ADD_ITEM",
      payload: {
        id,
        itemName,
        itemDate,
      },
    };
    dispatchItems(addAction);
  };

  const deleteItem = useCallback(
    (id) => {
      const deleteAction = {
        type: "DELETE_ITEM",
        payload: {
          id,
        },
      };
      dispatchItems(deleteAction);
    },
    [dispatchItems]
  );

  return (
    <TodoItemsContext.Provider value={{ todoItems, addNewItem, deleteItem }}>
      {children}
    </TodoItemsContext.Provider>
  );
};

export default TodoItemsContextProvider;
