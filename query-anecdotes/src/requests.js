const baseUrl = new URL("anecdotes", "http://localhost:3001");

export async function getAnecdotes() {
  const response = await fetch(baseUrl);
  const responseBody = await response.json().catch(() => ({}));

  if (!response.ok)
    throw new Error(responseBody.error ?? "Failed to fetch anecdotes");

  return responseBody;
}

export async function createAnecdote(newAnecdote) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newAnecdote),
  });

  const responseBody = await response.json().catch(() => ({}));

  if (!response.ok)
    throw new Error(responseBody.error ?? "Failed to create new anecdote");

  return responseBody;
}

export async function updateAnecdote(updatedAnecdote) {
  const response = await fetch(`${baseUrl}/${updatedAnecdote.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedAnecdote),
  });

  const responseBody = await response.json().catch(() => ({}));

  if (!response.ok)
    throw new Error(
      responseBody.error ?? `Failed to update anecdote ${updatedAnecdote.id}`,
    );

  return responseBody;
}
