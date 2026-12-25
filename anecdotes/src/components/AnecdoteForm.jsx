import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
  const { add } = useAnecdoteActions();

  const addAnecdote = (event) => {
    event.preventDefault();
    const anecdote = event.target.anecdote.value.trim();
    if (anecdote) {
      add(anecdote);
    }
    event.target.reset();
  };

  return (
    <>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdote" data-testid="new" required />
        </div>
        <button>create</button>
      </form>
    </>
  );
};

export default AnecdoteForm;
