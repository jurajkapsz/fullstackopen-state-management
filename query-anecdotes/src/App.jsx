import { useAnecdotes } from "./hooks/useAnecdotes";
import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";

const App = () => {
  const { anecdotes, isPending, isError, queryError } = useAnecdotes();

  const handleVote = (anecdote) => {
    console.log("vote");
  };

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
        <mark>{`Server error: ${queryError.message}`}</mark>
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
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
