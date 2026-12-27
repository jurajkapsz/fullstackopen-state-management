import { useEffect } from "react";
import {
  useAnecdoteActions,
  useNotification,
  useNotificationActions,
} from "./store";
import AnecdoteForm from "./components/AnecdoteForm";
import AnecdoteList from "./components/AnecdoteList";
import Filter from "./components/Filter";
import Notification from "./components/Notification";

const App = () => {
  const { initialize } = useAnecdoteActions();
  const notification = useNotification();
  const { clear } = useNotificationActions();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (!notification) return;
    const timeoutId = setTimeout(clear, 5000);
    return () => clearTimeout(timeoutId);
  }, [notification, clear]);

  return (
    <div>
      <h2>Anecdotes</h2>
      <Notification />
      <Filter />
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  );
};

export default App;
