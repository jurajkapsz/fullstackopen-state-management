import { useAnecdoteActions, useNotificationActions } from "../store";

const AnecdoteForm = () => {
  const { add } = useAnecdoteActions();
  const { announce } = useNotificationActions();

  const addAnecdote = async (event) => {
    event.preventDefault();
    const anecdote = event.target.anecdote.value.trim();
    if (anecdote) {
      const ok = await add(anecdote);
      if (ok) {
        announce(`'${anecdote}' added successfully`);
        event.target.reset();
      } else {
        announce("failed to add anecdote, please try again later");
      }
    }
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
