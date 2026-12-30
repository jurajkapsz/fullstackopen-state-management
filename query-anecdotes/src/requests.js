const baseUrl = new URL("anecdotes", "http://localhost:3001");

export async function getAnecdotes() {
  const response = await fetch(baseUrl);

  if (!response.ok) throw new Error("Failed to fetch anecdotes");

  return response.json();
}
