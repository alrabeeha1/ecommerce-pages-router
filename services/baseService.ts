const API_URL = "https://dummyjson.com";

export async function get<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, options);

  if (!response.ok) {
    throw new Error(`API request failed. Status: ${response.status}`);
  }

  return response.json();
}
