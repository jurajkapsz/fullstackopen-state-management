import { describe, expect, test, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import useAnecdoteStore from "../store/anecdoteStore";

import AnecdoteList from "./AnecdoteList";

describe("<AnecdoteList />", () => {
  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: "" });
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
});
