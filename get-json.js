export async function getJSON(path, params) {
  const url = params ? `${path}?${new URLSearchParams(params)}` : path;

  const response = await fetch(url);

  if (response.ok === false) throw new Error(response.statusText);

  const json = typeof response.json === 'function'
    ? await response.json()
    : response;

  if ('error' in json) throw new Error(json.error);
  if ('data'  in json) return json.data;
}