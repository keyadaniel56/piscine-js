export async function getJSON(path, params) {
  const url = params ? `${path}?${new URLSearchParams(params)}` : path;

  const response = await fetch(url);

  try {
    if (!response.ok) throw new Error(response.statusText);

    const json = await response.json();

    if ('error' in json) throw new Error(json.error);
    if ('data'  in json) return json.data;
  } catch (err) {
    if (err.message) throw err;
  }
}