// src/services/jsonbin.js
//
// JSONBin v3 API helpers.
// You need:
//  - BIN ID
//  - API KEY (Master key)
// Docs: https://jsonbin.io (create a bin, grab Bin ID, and an API key)

const BIN_ID =
  (typeof import.meta !== 'undefined' ? import.meta.env?.VITE_JSONBIN_BIN_ID : undefined) ||
  (typeof process !== 'undefined' ? process.env?.REACT_APP_JSONBIN_BIN_ID : undefined);

const API_KEY =
  (typeof import.meta !== 'undefined' ? import.meta.env?.VITE_JSONBIN_API_KEY : undefined) ||
  (typeof process !== 'undefined' ? process.env?.REACT_APP_JSONBIN_API_KEY : undefined);

const BASE = 'https://api.jsonbin.io/v3';

const headers = () => ({
  'Content-Type': 'application/json',
  'X-Master-Key': API_KEY || '',
});

export async function loadRemote() {
  if (!BIN_ID || !API_KEY) {
    throw new Error('JSONBin credentials missing. Set BIN_ID and API_KEY.');
  }
  const res = await fetch(`${BASE}/b/${BIN_ID}/latest`, {
    method: 'GET',
    headers: headers(),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`JSONBin load failed: ${res.status} ${txt}`);
  }
  const json = await res.json();
  return json?.record ?? null; // record holds your data
}

export async function saveRemote(stateObj) {
  if (!BIN_ID || !API_KEY) {
    throw new Error('JSONBin credentials missing. Set BIN_ID and API_KEY.');
  }
  const res = await fetch(`${BASE}/b/${BIN_ID}`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify(stateObj),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`JSONBin save failed: ${res.status} ${txt}`);
  }
  const json = await res.json();
  return json;
}

/**
 * Optional: create a new bin if you don't have one yet.
 * Call once, copy the returned bin id to your env.
 */
export async function createBin(initial) {
  if (!API_KEY) throw new Error('JSONBin API Key missing.');
  const res = await fetch(`${BASE}/b`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(initial),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`JSONBin create failed: ${res.status} ${txt}`);
  }
  const json = await res.json();
  return json; // contains metadata including id
}
