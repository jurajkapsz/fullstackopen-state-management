const baseUrl = new URL("anecdotes", "http://localhost:3001");

export async function getAnecdotes() {
  const response = await fetch(baseUrl);

  if (!response.ok) throw new Error("Failed to fetch anecdotes");

  return response.json();
}

export async function createAnecdote(newAnecdote) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newAnecdote),
  });

  if (!response.ok) throw new Error("Failed to create new anecdote");

  return response.json();
}
