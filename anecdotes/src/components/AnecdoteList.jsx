import {
  useAnecdotes,
  useAnecdoteActions,
  useNotificationActions,
} from "../store";

const AnecdoteList = () => {
  const anecdotes = useAnecdotes();
  const { vote } = useAnecdoteActions();
  const { announce } = useNotificationActions();

  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes);

  const handleVote = async (anecdote) => {
    const ok = await vote(anecdote.id);
    if (ok) {
      announce(`you voted '${anecdote.content}'`);
    } else {
      announce("vote failed to register, please try again later");
    }
  };

  return (
    <>
      {sortedAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </>
  );
};

export default AnecdoteList;
