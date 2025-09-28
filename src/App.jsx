import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AddToDo from "./components/AddToDo";
import Heading from "./components/Heading";
import TodoItem from "./components/TodoItem";
import TodoItemsContextProvider from "./store/todo-items-store-2";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  return (
    <TodoItemsContextProvider>
      <center>
        <Heading></Heading>
        <AddToDo></AddToDo>
        <WelcomeMessage></WelcomeMessage>
        <TodoItem></TodoItem>
      </center>
    </TodoItemsContextProvider>
  );
}

export default App;
