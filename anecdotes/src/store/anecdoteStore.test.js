import { describe, test, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import anecdoteService from "../services/anecdotes";
import useAnecdoteStore, {
  useAnecdoteActions,
  useAnecdotes,
} from "./anecdoteStore";

vi.mock("../services/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}));

describe("Anecdotes store", () => {
  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: "" });
    vi.clearAllMocks();
  });

  test("initialize loads anecdotes from the backend", async () => {
    const mockAnecdotes = [
      {
        content: "Make it work, then make it fast",
        id: "1",
        votes: 0,
      },
      {
        content: "There are two hard things in computer science",
        id: "2",
        votes: 10,
      },
      {
        content: "Untested code is broken code",
        id: "3",
        votes: 3,
      },
    ];

    anecdoteService.getAll.mockResolvedValue(mockAnecdotes);

    const { result } = renderHook(() => useAnecdoteActions());

    await act(async () => {
      await result.current.initialize();
    });

    expect(useAnecdoteStore.getState().anecdotes).toEqual(mockAnecdotes);
  });

  test("returned anecdotes from the store are sorted by votes descending", async () => {
    const anecdotes = [
      {
        content: "Make it work, then make it fast",
        id: "1",
        votes: 0,
      },
      {
        content: "There are two hard things in computer science",
        id: "2",
        votes: 10,
      },
      {
        content: "Untested code is broken code",
        id: "3",
        votes: 3,
      },
    ];

    useAnecdoteStore.setState({ anecdotes });
    const { result } = renderHook(() => useAnecdotes());

    expect(result.current).toEqual([
      {
        content: "There are two hard things in computer science",
        id: "2",
        votes: 10,
      },
      {
        content: "Untested code is broken code",
        id: "3",
        votes: 3,
      },
      {
        content: "Make it work, then make it fast",
        id: "1",
        votes: 0,
      },
    ]);
  });

  test("useAnecdotes returns only anecdotes matching the filter", async () => {
    const anecdotes = [
      {
        content: "Make it work, then make it fast",
        id: "1",
        votes: 0,
      },
      {
        content: "There are two hard things in computer science",
        id: "2",
        votes: 10,
      },
      {
        content: "Untested code is broken code",
        id: "3",
        votes: 3,
      },
    ];

    useAnecdoteStore.setState({ anecdotes });

    const { result: anecdoteActions } = renderHook(() => useAnecdoteActions());
    act(() => anecdoteActions.current.setFilter("Make it work"));

    const { result } = renderHook(() => useAnecdotes());

    expect(result.current).toEqual([
      {
        content: "Make it work, then make it fast",
        id: "1",
        votes: 0,
      },
    ]);
  });

  test("voting action increases votes by one", async () => {
    const anecdote = {
      content: "Make it work, then make it fast",
      id: "1",
      votes: 3,
    };

    useAnecdoteStore.setState({ anecdotes: [anecdote] });

    anecdoteService.update.mockResolvedValueOnce({
      ...anecdote,
      votes: 4,
    });

    const success = await useAnecdoteStore.getState().actions.vote("1");

    expect(useAnecdoteStore.getState().anecdotes).toEqual([
      {
        ...anecdote,
        votes: 4,
      },
    ]);

    expect(success).toBe(true);
  });
});
