import { describe, expect, test, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import useAnecdoteStore from "../store/anecdoteStore";
import anecdoteService from "../services/anecdotes";
import AnecdoteList from "./AnecdoteList";

vi.mock("../services/anecdotes", () => ({
  default: {
    update: vi.fn(),
  },
}));

describe("<AnecdoteList />", () => {
  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: "" });
    vi.clearAllMocks();
  });

  test("component renders anecdotes in descending votes order", () => {
    const anecdotes = [
      {
        content: "anecdote least votes",
        id: "1",
        votes: 0,
      },
      {
        content: "anecdote most votes",
        id: "2",
        votes: 10,
      },
      {
        content: "anecdote middle votes",
        id: "3",
        votes: 3,
      },
    ];

    useAnecdoteStore.setState({ anecdotes });

    render(<AnecdoteList />);

    const content = screen.getAllByText("anecdote", { exact: false });

    expect(content.map((anecdoteEl) => anecdoteEl.textContent)).toEqual([
      "anecdote most votes",
      "anecdote middle votes",
      "anecdote least votes",
    ]);
  });

  test("component receives filtered anecdotes", () => {
    useAnecdoteStore.setState({
      anecdotes: [
        {
          content: "Make it work, then make it fast",
          id: "1",
          votes: 0,
        },
        {
          content: "Untested code is broken code",
          id: "3",
          votes: 3,
        },
      ],
      filter: "",
    });

    useAnecdoteStore.getState().actions.setFilter("Make it work");

    render(<AnecdoteList />);

    expect(
      screen.queryByText("Make it work, then make it fast", { exact: false }),
    ).not.toBeNull();
    expect(
      screen.queryByText("Untested code is broken code", { exact: false }),
    ).toBeNull();
  });

  test("vote action increases votes on an anecdote", async () => {
    useAnecdoteStore.setState({
      anecdotes: [
        {
          content: "Make it work, then make it fast",
          id: "1",
          votes: 0,
        },
      ],
      filter: "",
    });
    anecdoteService.update.mockResolvedValueOnce({
      content: "Make it work, then make it fast",
      id: "1",
      votes: 1,
    });

    render(<AnecdoteList />);

    expect(screen.getByText("has 0", { exact: false })).not.toBeNull();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "vote" }));

    expect(await screen.findByText("has 1", { exact: false })).not.toBeNull();
  });
});
