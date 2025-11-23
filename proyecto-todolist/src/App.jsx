import { useState, useEffect } from "react";
import { loadTodos, saveTodos } from "./utils/storage";
import { Box, Heading } from "@chakra-ui/react";

import Form from "./components/Form";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const stored = loadTodos();
    setTodos(stored);
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  return (
    <Box maxW="600px" mx="auto" mt={10} p={4}>
      <Heading mb={6} textAlign="center">
        Todo App
      </Heading>

      <Form setTodos={setTodos} todos={todos} />
      <TodoList todos={todos} setTodos={setTodos} />
    </Box>
  );
}

export default App;
