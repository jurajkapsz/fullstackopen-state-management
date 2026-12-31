import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAnecdotes, createAnecdote, updateAnecdote } from "../requests";
import { useNotification } from "./useNotification";

export function useAnecdotes() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();

  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: getAnecdotes,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(["anecdotes"]);
      queryClient.setQueryData(["anecdotes"], anecdotes.concat(newAnecdote));
      notify(`anecdote '${newAnecdote.content}' created`);
    },
    onError: (error) => {
      notify(error.message);
    },
  });

  const voteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updatedAnecdote) => {
      // Manual local state update:
      queryClient.setQueryData(["anecdotes"], (prev) =>
        prev.map((anecdote) =>
          anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote,
        ),
      );

      // Also works:
      // queryClient.invalidateQueries({ queryKey: ["anecdotes"] });

      notify(`anecdote '${updatedAnecdote.content}' voted`);
    },
    onError: (error) => {
      notify(error.message);
    },
  });

  return {
    anecdotes: result.data,
    addAnecdote: (content) => newAnecdoteMutation.mutate({ content, votes: 0 }),
    voteForAnecdote: (anecdote) =>
      voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 }),
    isPending: result.isPending,
    isError: result.isError,
  };
}
