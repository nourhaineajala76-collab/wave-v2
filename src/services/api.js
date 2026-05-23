// All API calls go directly to PHP files (avoids router/CORS issues)
const BASE = 'http://localhost/wave-php';

function getToken() {
  return localStorage.getItem('wave_token') || '';
}

function headers() {
  return {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + getToken()
  };
}

export async function apiLogin(email, password) {
  const r = await fetch(BASE + '/api/auth/login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return r.json();
}

export async function apiRegister(username, email, password) {
  const r = await fetch(BASE + '/api/auth/register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  });
  return r.json();
}

export async function apiGetTracks(params) {
  const q = new URLSearchParams(params).toString();
  const r = await fetch(BASE + '/api/tracks/index.php?' + q);
  return r.json();
}

export async function apiGetArtists() {
  const r = await fetch(BASE + '/api/artists/index.php');
  return r.json();
}

export async function apiGetArtistTracks(id) {
  const r = await fetch(BASE + '/api/artists/tracks.php?id=' + id);
  return r.json();
}

export async function apiLikeTrack(id) {
  const r = await fetch(BASE + '/api/users/liked_add.php?track_id=' + id, {
    method: 'POST', headers: headers()
  });
  return r.json();
}

export async function apiUnlikeTrack(id) {
  const r = await fetch(BASE + '/api/users/liked_remove.php?track_id=' + id, {
    method: 'POST', headers: headers()
  });
  return r.json();
}

export async function apiGetLiked() {
  const r = await fetch(BASE + '/api/users/liked_get.php', { headers: headers() });
  return r.json();
}
