import {
  useAnecdotes,
  useAnecdoteActions,
  useNotificationActions,
} from "../store";

const AnecdoteList = () => {
  const anecdotes = useAnecdotes();
  const { vote, remove } = useAnecdoteActions();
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

  const handleRemove = async (anecdote) => {
    const ok = await remove(anecdote.id);
    if (ok) {
      announce(`'${anecdote.content}' was deleted`);
    } else {
      announce("failed to delete anecdote, please try again later");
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
            {anecdote.votes === 0 && (
              <button onClick={() => handleRemove(anecdote)}>delete</button>
            )}
          </div>
        </div>
      ))}
    </>
  );
};

export default AnecdoteList;
