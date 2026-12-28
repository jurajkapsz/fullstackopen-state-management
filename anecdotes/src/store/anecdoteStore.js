import { create } from "zustand";
import anecdoteService from "../services/anecdotes";

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: "",
  actions: {
    initialize: async () => {
      try {
        const anecdotes = await anecdoteService.getAll();
        set(() => ({ anecdotes }));
      } catch (err) {
        console.error(err.message);
      }
    },
    vote: async (anecdoteId) => {
      const anecdoteToUpdate = get().anecdotes.find(
        (anecdote) => anecdote.id === anecdoteId,
      );

      if (!anecdoteToUpdate) return false;

      try {
        const updatedAnecdote = await anecdoteService.update(anecdoteId, {
          ...anecdoteToUpdate,
          votes: anecdoteToUpdate.votes + 1,
        });
        set((state) => ({
          anecdotes: state.anecdotes.map((anecdote) =>
            anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote,
          ),
        }));
        return true;
      } catch (err) {
        console.error(err.message);
        return false;
      }
    },
    add: async (content) => {
      try {
        const newAnecdote = await anecdoteService.create(content);
        set((state) => ({
          anecdotes: state.anecdotes.concat(newAnecdote),
        }));
        return true;
      } catch (err) {
        console.error(err.message);
        return false;
      }
    },
    remove: async (anecdoteId) => {
      const anecdoteToRemove = get().anecdotes.find(
        (anecdote) => anecdote.id === anecdoteId,
      );

      if (!anecdoteToRemove || anecdoteToRemove.votes !== 0) return false;

      try {
        await anecdoteService.remove(anecdoteId);
        set((state) => ({
          anecdotes: state.anecdotes.filter(
            (anecdote) => anecdote.id !== anecdoteId,
          ),
        }));
        return true;
      } catch (err) {
        console.error(err.message);
        return false;
      }
    },
    setFilter: (value) => set(() => ({ filter: value })),
  },
}));

export const useFilter = () => useAnecdoteStore((state) => state.filter);

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes);
  const filter = useAnecdoteStore((state) => state.filter);

  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes);

  return filter
    ? sortedAnecdotes.filter((anecdote) =>
        anecdote.content.toLowerCase().includes(filter.toLowerCase()),
      )
    : sortedAnecdotes;
};

export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);

export default useAnecdoteStore;
