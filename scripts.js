// scripts.js - funções comuns para todas as páginas

// --- utilitários de localStorage ------------------------------------------------
function getStorageArray(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function saveStorageArray(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}

function saveToStorageArray(key, item) {
  const arr = getStorageArray(key);
  arr.push(item);
  saveStorageArray(key, arr);
}

function generateId() {
  return `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

// --- form / select helpers ----------------------------------------------------
function populateFilmOptions(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const filmes = getStorageArray('filmes');
  sel.innerHTML = '';
  if (filmes.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Nenhum filme cadastrado';
    sel.appendChild(opt);
    return;
  }
  filmes.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = `${f.titulo} (${f.genero})`;
    sel.appendChild(opt);
  });
}

function populateSalaOptions(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const salas = getStorageArray('salas');
  sel.innerHTML = '';
  if (salas.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Nenhuma sala cadastrada';
    sel.appendChild(opt);
    return;
  }
  salas.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.nome} (${s.tipo})`;
    sel.appendChild(opt);
  });
}

function populateSessaoOptions(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const sessoes = getStorageArray('sessoes');
  const filmes = getStorageArray('filmes');
  const salas = getStorageArray('salas');
  sel.innerHTML = '';
  if (sessoes.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Nenhuma sessão cadastrada';
    sel.appendChild(opt);
    return;
  }
  sessoes.forEach(sess => {
    const filme = filmes.find(f => f.id === sess.filmeId) || { titulo: '—' };
    const sala = salas.find(s => s.id === sess.salaId) || { nome: '—' };
    const opt = document.createElement('option');
    opt.value = sess.id;
    opt.textContent = `${filme.titulo} — ${sala.nome} — ${formatDateTime(sess.datahora)}`;
    sel.appendChild(opt);
  });
}

// --- formatação de datas ------------------------------------------------------
function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (isNaN(d)) return value;
  // dd/mm/yyyy hh:mm
  const pad = s => String(s).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// --- funções utilitárias expostas globalmente ---------------------------------
window.getStorageArray = getStorageArray;
window.saveToStorageArray = saveToStorageArray;
window.generateId = generateId;
window.populateFilmOptions = populateFilmOptions;
window.populateSalaOptions = populateSalaOptions;
window.populateSessaoOptions = populateSessaoOptions;
window.formatDateTime = formatDateTime;
