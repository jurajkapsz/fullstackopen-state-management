const baseUrl = new URL("anecdotes", "http://localhost:3001/");

const getAll = async () => {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch anecdotes");
  }

  return await response.json();
};

export default { getAll };
