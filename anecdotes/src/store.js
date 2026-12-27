import { create } from "zustand";
import anecdoteService from "./services/anecdotes";

const useAnecdoteStore = create((set) => ({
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
    vote: (anecdoteId) =>
      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === anecdoteId
            ? { ...anecdote, votes: anecdote.votes + 1 }
            : anecdote,
        ),
      })),
    add: async (content) => {
      try {
        const newAnecdote = await anecdoteService.create(content);
        set((state) => ({
          anecdotes: state.anecdotes.concat(newAnecdote),
        }));
      } catch (err) {
        console.error(err.message);
      }
    },
    setFilter: (value) => set(() => ({ filter: value })),
  },
}));

export const useFilter = () => useAnecdoteStore((state) => state.filter);

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes);
  const filter = useAnecdoteStore((state) => state.filter);

  return filter
    ? anecdotes.filter((anecdote) =>
        anecdote.content.toLowerCase().includes(filter.toLowerCase()),
      )
    : anecdotes;
};

export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);
