import { useAnecdotes } from "./hooks/useAnecdotes";
import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";

const App = () => {
  const { anecdotes, voteForAnecdote, isPending, isError } =
    useAnecdotes();

  if (isPending) {
    return (
      <div>
        <mark>loading data...</mark>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <mark>anecdote service not available due to problems in server</mark>
      </div>
    );
  }

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => voteForAnecdote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
