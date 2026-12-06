const API_URL = import.meta.env.VITE_API_URL;

export async function getProjects() {
  const url = `${API_URL}/api/projects`;
  console.log("Fetching:", url);
  try {
    const res = await fetch(`${API_URL}/api/projects`);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const data = await res.json();
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
}
