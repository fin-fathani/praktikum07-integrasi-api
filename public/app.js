let token = null;
let role = null;
const $ = id => document.getElementById(id);
function setStatus(message, error = false) {
  $('status').textContent = message;
  $('status').classList.toggle('error', error);
}
function setAction(message, error = false) {
  $('actionStatus').textContent = message;
  $('actionStatus').classList.toggle('error', error);
}
async function api(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: { Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}) }
  });
  const text = await res.text();
  let body = null;
  try { if (text) body = JSON.parse(text); }
  catch { throw Error('Respons bukan JSON.'); }
  if (!res.ok) throw Error(body?.error?.message || `HTTP ${res.status}`);
  return body;
}
function renderBooks(items) {
  $('books').replaceChildren();
  if (items.length === 0) {
    const li = document.createElement('li');
    li.className = 'book-empty';
    li.textContent = 'Tidak ada buku yang cocok dengan pencarian.';
    $('books').appendChild(li);
    setStatus('Tidak ada buku yang cocok.');
    return;
  }
  for (const b of items) {
    const li = document.createElement('li');
    li.className = 'book-row';
    const id = document.createElement('span');
    id.className = 'book-id';
    id.textContent = `#${b.id}`;
    const judul = document.createElement('span');
    judul.className = 'book-title';
    judul.textContent = b.judul; // textContent, bukan innerHTML.
    const availability = document.createElement('span');
    availability.className = `availability${b.tersedia ? '' : ' no'}`;
    availability.textContent = b.tersedia ? 'Tersedia' : 'Tidak tersedia';
    li.append(id, judul, availability);
    $('books').appendChild(li);
  }
  setStatus(`${items.length} buku ditemukan melalui ${$('mode').value.toUpperCase()}.`);
}
async function loadBooks() {
  if (!token) return;
  setStatus('Memuat data...');
  $('load').disabled = true;
  try {
    const q = $('search').value.trim();
    let items;
    if ($('mode').value === 'rest') {
      const result = await api(`/api/buku?q=${encodeURIComponent(q)}`);
      items = result.data;
    } else {
      const query = 'query Katalog($q: String) { buku(q: $q) { id judul tersedia } }';
      const result = await api('/graphql', {
        method: 'POST', body: JSON.stringify({ query, variables: { q } })
      });
      if (result.errors?.length) throw Error(result.errors[0].message);
      items = result.data.buku;
    }
    if (!Array.isArray(items)) throw Error('Struktur data tidak sesuai.');
    renderBooks(items);
  } catch (err) { setStatus(`Gagal: ${err.message}`, true); }
  finally { $('load').disabled = !token; }
}
$('login').addEventListener('click', async () => {
  try {
    const result = await api('/auth/login', {
      method: 'POST', body: JSON.stringify({
        username: $('username').value, password: $('password').value
      })
    });
    token = result.data.access_token;
    role = result.data.role;
    $('password').value = '';
    $('account').textContent = `Login: ${$('username').value} (${role})`;
    $('account').className = 'account-status active';
    $('logout').disabled = false;
    $('load').disabled = false;
    $('adminPanel').hidden = role !== 'admin';
    await loadBooks();
  } catch (err) {
    $('account').textContent = `Login gagal: ${err.message}`;
    $('account').className = 'account-status error';
  }
});
$('logout').addEventListener('click', async () => {
  try { if (token) await api('/auth/logout', { method: 'POST' }); }
  catch { /* Hapus identitas browser meski backend tak bisa dihubungi. */ }
  token = null;
  role = null;
  $('logout').disabled = true;
  $('load').disabled = true;
  $('adminPanel').hidden = true;
  $('books').replaceChildren();
  $('account').textContent = 'Belum login';
  $('account').className = 'account-status';
  setStatus('Login untuk memulai.');
});
$('load').addEventListener('click', loadBooks);
$('mode').addEventListener('change', () => { if (token) loadBooks(); });
$('search').addEventListener('keydown', e => { if (e.key === 'Enter' && token) loadBooks(); });
$('password').addEventListener('keydown', e => { if (e.key === 'Enter') $('login').click(); });
$('add').addEventListener('click', async () => {
  if (role !== 'admin') return;
  const input = { judul: $('judul').value, tersedia: $('tersedia').checked };
  try {
    const mode = $('mode').value;
    if (mode === 'rest') {
      await api('/api/buku', { method: 'POST', body: JSON.stringify(input) });
    } else {
      const query = 'mutation Tambah($input: BukuInput!) { tambahBuku(input: $input) { id } }';
      const result = await api('/graphql', {
        method: 'POST', body: JSON.stringify({ query, variables: { input } })
      });
      if (result.errors?.length) throw Error(result.errors[0].message);
    }
    $('judul').value = '';
    $('search').value = '';
    setAction(`Berhasil menambah buku melalui ${mode.toUpperCase()}. Coba ganti mode API.`);
    await loadBooks();
  } catch (err) { setAction(`Gagal menambah: ${err.message}`, true); }
});
