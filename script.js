// ============================================================
// CLASSES DE ENTIDADES
// ============================================================
class Categoria {
  constructor(nome, descricao) {
    this.id = ++Categoria.counter;
    this.nome = nome;
    this.descricao = descricao;
  }
}
Categoria.counter = 0;

class Curso {
  constructor(titulo, descricao, idInstrutor, idCategoria, nivel, totalAulas, totalHoras, dataPublicacao) {
    this.id = ++Curso.counter;
    this.titulo = titulo;
    this.descricao = descricao;
    this.idInstrutor = idInstrutor;
    this.idCategoria = idCategoria;
    this.nivel = nivel;
    this.totalAulas = totalAulas || 0;
    this.totalHoras = totalHoras || 0;
    this.dataPublicacao = dataPublicacao || new Date().toISOString().split('T')[0];
  }
}
Curso.counter = 0;

class Modulo {
  constructor(idCurso, titulo, ordem) {
    this.id = ++Modulo.counter;
    this.idCurso = idCurso;
    this.titulo = titulo;
    this.ordem = ordem;
  }
}
Modulo.counter = 0;

class Aula {
  constructor(idModulo, titulo, tipoConteudo, urlConteudo, duracaoMinutos, ordem) {
    this.id = ++Aula.counter;
    this.idModulo = idModulo;
    this.titulo = titulo;
    this.tipoConteudo = tipoConteudo;
    this.urlConteudo = urlConteudo;
    this.duracaoMinutos = duracaoMinutos || 10;
    this.ordem = ordem;
  }
}
Aula.counter = 0;

class Usuario {
  constructor(nomeCompleto, email, senhaHash) {
    this.id = ++Usuario.counter;
    this.nomeCompleto = nomeCompleto;
    this.email = email;
    this.senhaHash = senhaHash;
    this.dataCadastro = new Date().toISOString().split('T')[0];
  }
}
Usuario.counter = 0;

class Matricula {
  constructor(idUsuario, idCurso, dataMatricula) {
    this.id = ++Matricula.counter;
    this.idUsuario = idUsuario;
    this.idCurso = idCurso;
    this.dataMatricula = dataMatricula || new Date().toISOString().split('T')[0];
    this.dataConclusao = null;
  }
}
Matricula.counter = 0;

class ProgressoAula {
  constructor(idUsuario, idAula, status, dataConclusao) {
    this.idUsuario = idUsuario;
    this.idAula = idAula;
    this.status = status;
    this.dataConclusao = dataConclusao || new Date().toISOString().split('T')[0];
  }
}

class Avaliacao {
  constructor(idUsuario, idCurso, nota, comentario) {
    this.id = ++Avaliacao.counter;
    this.idUsuario = idUsuario;
    this.idCurso = idCurso;
    this.nota = nota;
    this.comentario = comentario;
    this.dataAvaliacao = new Date().toISOString().split('T')[0];
  }
}
Avaliacao.counter = 0;

class Trilha {
  constructor(titulo, descricao, idCategoria) {
    this.id = ++Trilha.counter;
    this.titulo = titulo;
    this.descricao = descricao;
    this.idCategoria = idCategoria;
  }
}
Trilha.counter = 0;

class TrilhaCurso {
  constructor(idTrilha, idCurso, ordem) {
    this.idTrilha = idTrilha;
    this.idCurso = idCurso;
    this.ordem = ordem;
  }
}

class Certificado {
  constructor(idUsuario, idCurso, idTrilha) {
    this.id = ++Certificado.counter;
    this.idUsuario = idUsuario;
    this.idCurso = idCurso;
    this.idTrilha = idTrilha || null;
    this.codigoVerificacao = 'CERT-' + Math.random().toString(36).substr(2,8).toUpperCase();
    this.dataEmissao = new Date().toISOString().split('T')[0];
  }
}
Certificado.counter = 0;

class Plano {
  constructor(nome, descricao, preco, duracaoMeses) {
    this.id = ++Plano.counter;
    this.nome = nome;
    this.descricao = descricao;
    this.preco = preco;
    this.duracaoMeses = duracaoMeses;
  }
}
Plano.counter = 0;

class Assinatura {
  constructor(idUsuario, idPlano, dataInicio, dataFim) {
    this.id = ++Assinatura.counter;
    this.idUsuario = idUsuario;
    this.idPlano = idPlano;
    this.dataInicio = dataInicio;
    this.dataFim = dataFim;
  }
}
Assinatura.counter = 0;

class Pagamento {
  constructor(idAssinatura, valorPago, dataPagamento, metodoPagamento, idTransacaoGateway) {
    this.id = ++Pagamento.counter;
    this.idAssinatura = idAssinatura;
    this.valorPago = valorPago;
    this.dataPagamento = dataPagamento;
    this.metodoPagamento = metodoPagamento;
    this.idTransacaoGateway = idTransacaoGateway;
  }
}
Pagamento.counter = 0;

// ============================================================
// DADOS EM MEMÓRIA
// ============================================================
const db = {
  categorias: [], cursos: [], modulos: [], aulas: [],
  usuarios: [], matriculas: [], progresso: [], avaliacoes: [],
  trilhas: [], trilhasCursos: [], certificados: [],
  planos: [], assinaturas: [], pagamentos: []
};

// ============================================================
// NAVEGAÇÃO
// ============================================================
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.sidebar-link').forEach(l => {
    if (l.getAttribute('onclick')?.includes("'" + page + "'")) l.classList.add('active');
  });
  if (page === 'dashboard') refreshDashboard();
}

function switchTab(section, tab) {
  const allTabs = document.querySelectorAll(`#page-${section} .tab-item`);
  allTabs.forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById(`tab-${section}-lista`).style.display = tab === 'lista' ? 'block' : 'none';
  document.getElementById(`tab-${section}-form`).style.display = tab === 'form' ? 'block' : 'none';
  if (tab === 'form') populateCursoForm();
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg, type = 'success') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast-custom ${type}`;
  t.innerHTML = `<div class="d-flex align-items-center gap-2">
    <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}" style="color:${type === 'success' ? 'var(--accent3)' : 'var(--danger)'}"></i>
    <span style="font-size:.87rem">${msg}</span>
  </div>`;
  c.appendChild(t);
  setTimeout(() => { t.style.animation = 'slideOut .3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3000);
}

// ============================================================
// VALIDAÇÃO GENÉRICA
// ============================================================
function validateForm(formId) {
  const form = document.getElementById(formId);
  let valid = true;
  form.querySelectorAll('[required]').forEach(el => {
    if (!el.value.trim()) { el.classList.add('is-invalid'); valid = false; }
    else el.classList.remove('is-invalid');
  });
  // email
  form.querySelectorAll('[type=email]').forEach(el => {
    if (el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) {
      el.classList.add('is-invalid'); valid = false;
    }
  });
  // nota 1-5
  const nota = form.querySelector('#av-nota');
  if (nota && (nota.value < 1 || nota.value > 5)) { nota.classList.add('is-invalid'); valid = false; }
  return valid;
}

// ============================================================
// HELPERS
// ============================================================
function getById(arr, id) { return arr.find(x => x.id === +id); }
function getNome(arr, id, field = 'nome') { const o = getById(arr, id); return o ? (o[field] || o.titulo || o.nomeCompleto || '-') : '-'; }
function formatDate(d) { if (!d) return '-'; const [y,m,dia] = d.split('-'); return `${dia}/${m}/${y}`; }
function starRating(n) { return '★'.repeat(n) + '☆'.repeat(5-n); }

function populateSelect(selId, arr, valField, labelFn, addEmpty = true) {
  const sel = document.getElementById(selId);
  if (!sel) return;
  const cur = sel.value;
  sel.innerHTML = addEmpty ? '<option value="">Selecione...</option>' : '';
  arr.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item[valField];
    opt.textContent = labelFn(item);
    sel.appendChild(opt);
  });
  if (cur) sel.value = cur;
}

// ============================================================
// DASHBOARD
// ============================================================
function refreshDashboard() {
  document.getElementById('dash-usuarios').textContent = db.usuarios.length;
  document.getElementById('dash-cursos').textContent = db.cursos.length;
  document.getElementById('dash-matriculas').textContent = db.matriculas.length;
  const receita = db.pagamentos.reduce((s, p) => s + +p.valorPago, 0);
  document.getElementById('dash-receita').textContent = 'R$' + receita.toFixed(2);
  document.getElementById('userCount').textContent = db.usuarios.length + ' usuários';

  // Latest cursos
  const lc = document.getElementById('dash-latest-cursos');
  if (!db.cursos.length) { lc.innerHTML = '<div class="empty-state"><i class="bi bi-play-circle"></i><div class="mt-2">Nenhum curso</div></div>'; }
  else {
    lc.innerHTML = db.cursos.slice(-5).reverse().map(c =>
      `<div class="d-flex justify-content-between align-items-center py-2 border-bottom" style="border-color:var(--border)!important">
        <div><div style="font-size:.88rem;font-weight:600">${c.titulo}</div><div class="meta" style="font-size:.75rem;color:var(--muted)">${getNome(db.categorias, c.idCategoria)}</div></div>
        <span class="badge-level badge-${c.nivel?.toLowerCase().replace('é','e').replace('á','a') || 'iniciante'}">${c.nivel}</span>
      </div>`
    ).join('');
  }

  // Latest matrículas
  const lm = document.getElementById('dash-latest-matriculas');
  if (!db.matriculas.length) { lm.innerHTML = '<div class="empty-state"><i class="bi bi-journal-check"></i><div class="mt-2">Nenhuma matrícula</div></div>'; }
  else {
    lm.innerHTML = db.matriculas.slice(-5).reverse().map(m =>
      `<div class="d-flex justify-content-between align-items-center py-2 border-bottom" style="border-color:var(--border)!important">
        <div><div style="font-size:.88rem;font-weight:600">${getNome(db.usuarios, m.idUsuario, 'nomeCompleto')}</div><div style="font-size:.75rem;color:var(--muted)">${getNome(db.cursos, m.idCurso, 'titulo')}</div></div>
        <span style="font-size:.75rem;color:var(--muted)">${formatDate(m.dataMatricula)}</span>
      </div>`
    ).join('');
  }
}

// ============================================================
// CATEGORIAS
// ============================================================
document.getElementById('form-categoria').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-categoria')) return;
  const nome = document.getElementById('cat-nome').value.trim();
  if (db.categorias.find(c => c.nome.toLowerCase() === nome.toLowerCase())) { showToast('Categoria já existe!', 'error'); return; }
  db.categorias.push(new Categoria(nome, document.getElementById('cat-desc').value.trim()));
  document.getElementById('form-categoria').reset();
  renderCategorias();
  populateCategoriasAll();
  showToast('Categoria cadastrada!');
});

function renderCategorias() {
  const tbody = document.getElementById('tbody-categorias');
  if (!db.categorias.length) { tbody.innerHTML = '<tr><td colspan="5"><div class="empty-state"><i class="bi bi-tag"></i><div class="mt-2">Nenhuma categoria</div></div></td></tr>'; return; }
  tbody.innerHTML = db.categorias.map(c => {
    const qtd = db.cursos.filter(x => x.idCategoria === c.id).length;
    return `<tr>
      <td style="color:var(--muted);font-size:.75rem">#${c.id}</td>
      <td><strong>${c.nome}</strong></td>
      <td style="color:var(--muted);font-size:.85rem">${c.descricao || '-'}</td>
      <td><span class="badge" style="background:rgba(91,143,255,.15);color:var(--accent)">${qtd}</span></td>
      <td><button class="btn-danger-custom" onclick="deleteItem('categorias',${c.id},renderCategorias)"><i class="bi bi-trash"></i></button></td>
    </tr>`;
  }).join('');
}

function populateCategoriasAll() {
  ['filter-cat-curso','curso-categoria','trilha-cat','cert-trilha'].forEach(id => {
    const el = document.getElementById(id);
    if (!el || id === 'cert-trilha') return;
    const cur = el.value;
    while (el.options.length > 1) el.remove(1);
    db.categorias.forEach(c => { const o = document.createElement('option'); o.value = c.id; o.text = c.nome; el.appendChild(o); });
    if (cur) el.value = cur;
  });
  
  const f = document.getElementById('filter-cat-curso');
  if (f) {
    const cur = f.value;
    f.innerHTML = '<option value="">Todas as categorias</option>';
    db.categorias.forEach(c => { const o = document.createElement('option'); o.value = c.id; o.text = c.nome; f.appendChild(o); });
    if (cur) f.value = cur;
  }
}

// ============================================================
// CURSOS
// ============================================================
function populateCursoForm() {
  populateSelect('curso-instrutor', db.usuarios, 'id', u => u.nomeCompleto);
  populateSelect('curso-categoria', db.categorias, 'id', c => c.nome);
}

document.getElementById('form-curso').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-curso')) return;
  db.cursos.push(new Curso(
    document.getElementById('curso-titulo').value.trim(),
    document.getElementById('curso-desc').value.trim(),
    +document.getElementById('curso-instrutor').value,
    +document.getElementById('curso-categoria').value,
    document.getElementById('curso-nivel').value,
    +document.getElementById('curso-total-aulas').value,
    +document.getElementById('curso-total-horas').value,
    document.getElementById('curso-data-pub').value
  ));
  document.getElementById('form-curso').reset();
  renderCursos();
  populateCursosAll();
  populateCategoriasAll();
  showToast('Curso cadastrado!');
  switchTab('cursos','lista');
  document.querySelectorAll('#page-cursos .tab-item').forEach((t,i) => t.classList.toggle('active', i===0));
});

function renderCursos() {
  const grid = document.getElementById('grid-cursos');
  const catFilter = document.getElementById('filter-cat-curso')?.value;
  const nivelFilter = document.getElementById('filter-nivel-curso')?.value;
  let filtered = db.cursos.filter(c =>
    (!catFilter || c.idCategoria === +catFilter) &&
    (!nivelFilter || c.nivel === nivelFilter)
  );
  if (!filtered.length) { grid.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-play-circle"></i><div class="mt-2">Nenhum curso encontrado</div></div></div>'; return; }
  grid.innerHTML = filtered.map(c => `
    <div class="col-12 col-md-4">
      <div class="course-card">
        <div class="cat-tag">${getNome(db.categorias, c.idCategoria)}</div>
        <h6>${c.titulo}</h6>
        <div class="meta mb-2">${c.descricao || 'Sem descrição'}</div>
        <div class="d-flex gap-2 flex-wrap">
          <span class="badge-level badge-${(c.nivel||'').toLowerCase().replace('é','e').replace('á','a')}">${c.nivel}</span>
          <span style="font-size:.72rem;color:var(--muted)"><i class="bi bi-camera-video"></i> ${c.totalAulas} aulas</span>
          <span style="font-size:.72rem;color:var(--muted)"><i class="bi bi-clock"></i> ${c.totalHoras}h</span>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-2">
          <small style="color:var(--muted)">${getNome(db.usuarios, c.idInstrutor, 'nomeCompleto')}</small>
          <button class="btn-danger-custom" onclick="deleteItem('cursos',${c.id},renderCursos)"><i class="bi bi-trash"></i></button>
        </div>
      </div>
    </div>`).join('');
}

function populateCursosAll() {
  ['curso-instrutor','mod-curso','filter-mod-curso','mat-curso','av-curso','cert-curso','tc-curso'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const hasAll = id.startsWith('filter-');
    const cur = el.value;
    el.innerHTML = hasAll ? '<option value="">Todos os cursos</option>' : '<option value="">Selecione...</option>';
    db.cursos.forEach(c => { const o = document.createElement('option'); o.value = c.id; o.text = c.titulo; el.appendChild(o); });
    if (cur) el.value = cur;
  });
}

// ============================================================
// MÓDULOS
// ============================================================
document.getElementById('form-modulo').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-modulo')) return;
  db.modulos.push(new Modulo(+document.getElementById('mod-curso').value, document.getElementById('mod-titulo').value.trim(), +document.getElementById('mod-ordem').value));
  document.getElementById('form-modulo').reset();
  renderModulos();
  populateModulosAll();
  showToast('Módulo adicionado!');
});

function renderModulos() {
  const filter = document.getElementById('filter-mod-curso')?.value;
  const tbody = document.getElementById('tbody-modulos');
  let list = filter ? db.modulos.filter(m => m.idCurso === +filter) : db.modulos;
  list = [...list].sort((a,b) => a.ordem - b.ordem);
  if (!list.length) { tbody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-collection"></i><div class="mt-2">Nenhum módulo</div></div></td></tr>'; return; }
  tbody.innerHTML = list.map(m => {
    const qtdAulas = db.aulas.filter(a => a.idModulo === m.id).length;
    return `<tr>
      <td style="color:var(--muted);font-size:.75rem">#${m.id}</td>
      <td style="font-size:.85rem">${getNome(db.cursos, m.idCurso, 'titulo')}</td>
      <td><strong>${m.titulo}</strong></td>
      <td><span class="badge" style="background:rgba(167,139,250,.15);color:var(--accent2)">${m.ordem}</span></td>
      <td><span style="color:var(--muted);font-size:.83rem">${qtdAulas} aulas</span></td>
      <td><button class="btn-danger-custom" onclick="deleteItem('modulos',${m.id},renderModulos)"><i class="bi bi-trash"></i></button></td>
    </tr>`;
  }).join('');
}

function populateModulosAll() {
  ['aula-modulo','filter-aula-modulo'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const hasAll = id.startsWith('filter-');
    const cur = el.value;
    el.innerHTML = hasAll ? '<option value="">Todos os módulos</option>' : '<option value="">Selecione um módulo...</option>';
    db.modulos.forEach(m => {
      const o = document.createElement('option');
      o.value = m.id;
      o.text = `${getNome(db.cursos, m.idCurso, 'titulo')} › ${m.titulo}`;
      el.appendChild(o);
    });
    if (cur) el.value = cur;
  });
}

// ============================================================
// AULAS
// ============================================================
document.getElementById('form-aula').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-aula')) return;
  db.aulas.push(new Aula(
    +document.getElementById('aula-modulo').value,
    document.getElementById('aula-titulo').value.trim(),
    document.getElementById('aula-tipo').value,
    document.getElementById('aula-url').value.trim(),
    +document.getElementById('aula-duracao').value,
    +document.getElementById('aula-ordem').value
  ));
  document.getElementById('form-aula').reset();
  renderAulas();
  renderModulos();
  populateAulasAll();
  showToast('Aula adicionada!');
});

function renderAulas() {
  const filter = document.getElementById('filter-aula-modulo')?.value;
  const tbody = document.getElementById('tbody-aulas');
  let list = filter ? db.aulas.filter(a => a.idModulo === +filter) : db.aulas;
  list = [...list].sort((a,b) => a.ordem - b.ordem);
  if (!list.length) { tbody.innerHTML = '<tr><td colspan="7"><div class="empty-state"><i class="bi bi-camera-video"></i><div class="mt-2">Nenhuma aula</div></div></td></tr>'; return; }
  const tipoBadge = t => t === 'Vídeo' ? 'badge-video' : t === 'Texto' ? 'badge-texto' : 'badge-quiz';
  tbody.innerHTML = list.map(a => `<tr>
    <td style="color:var(--muted);font-size:.75rem">#${a.id}</td>
    <td style="font-size:.82rem;color:var(--muted)">${getNome(db.modulos, a.idModulo, 'titulo')}</td>
    <td><strong style="font-size:.87rem">${a.titulo}</strong></td>
    <td><span class="badge-level ${tipoBadge(a.tipoConteudo)}">${a.tipoConteudo}</span></td>
    <td style="color:var(--muted);font-size:.83rem">${a.duracaoMinutos}min</td>
    <td><span class="badge" style="background:rgba(251,191,36,.1);color:var(--warn);border-radius:6px;font-size:.72rem;padding:.2rem .5rem">${a.ordem}</span></td>
    <td><button class="btn-danger-custom" onclick="deleteItem('aulas',${a.id},renderAulas)"><i class="bi bi-trash"></i></button></td>
  </tr>`).join('');
}

function populateAulasAll() {
  ['prog-aula'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const cur = el.value;
    el.innerHTML = '<option value="">Selecione uma aula...</option>';
    db.aulas.forEach(a => {
      const o = document.createElement('option');
      o.value = a.id;
      o.text = `${getNome(db.modulos, a.idModulo, 'titulo')} › ${a.titulo}`;
      el.appendChild(o);
    });
    if (cur) el.value = cur;
  });
}

// ============================================================
// TRILHAS
// ============================================================
document.getElementById('form-trilha').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-trilha')) return;
  db.trilhas.push(new Trilha(
    document.getElementById('trilha-titulo').value.trim(),
    document.getElementById('trilha-desc').value.trim(),
    +document.getElementById('trilha-cat').value || null
  ));
  document.getElementById('form-trilha').reset();
  renderTrilhas();
  populateTrilhasAll();
  showToast('Trilha criada!');
});

document.getElementById('form-trilha-curso').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-trilha-curso')) return;
  const idT = +document.getElementById('tc-trilha').value;
  const idC = +document.getElementById('tc-curso').value;
  if (db.trilhasCursos.find(tc => tc.idTrilha === idT && tc.idCurso === idC)) { showToast('Curso já nessa trilha!', 'error'); return; }
  db.trilhasCursos.push(new TrilhaCurso(idT, idC, +document.getElementById('tc-ordem').value));
  document.getElementById('form-trilha-curso').reset();
  renderTrilhas();
  showToast('Curso adicionado à trilha!');
});

function renderTrilhas() {
  const container = document.getElementById('list-trilhas');
  if (!db.trilhas.length) { container.innerHTML = '<div class="empty-state"><i class="bi bi-diagram-3"></i><div class="mt-2">Nenhuma trilha</div></div>'; return; }
  container.innerHTML = db.trilhas.map(t => {
    const cursos = db.trilhasCursos.filter(tc => tc.idTrilha === t.id).sort((a,b) => a.ordem-b.ordem);
    return `<div class="stat-card mb-3">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <div style="font-family:'Syne',sans-serif;font-weight:700">${t.titulo}</div>
          <div style="color:var(--muted);font-size:.82rem">${t.descricao || ''} ${t.idCategoria ? '· '+getNome(db.categorias,t.idCategoria) : ''}</div>
        </div>
        <button class="btn-danger-custom" onclick="deleteItem('trilhas',${t.id},renderTrilhas)"><i class="bi bi-trash"></i></button>
      </div>
      ${cursos.length ? `<div class="d-flex flex-wrap gap-2 mt-2">${cursos.map((tc,i) =>
        `<span style="background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:.3rem .8rem;font-size:.8rem">
          <span style="color:var(--muted)">${tc.ordem}.</span> ${getNome(db.cursos,tc.idCurso,'titulo')}
        </span>`).join('')}</div>` : `<div style="color:var(--muted);font-size:.83rem">Nenhum curso nesta trilha.</div>`}
    </div>`;
  }).join('');
}

function populateTrilhasAll() {
  ['tc-trilha','cert-trilha'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const cur = el.value;
    el.innerHTML = id === 'cert-trilha' ? '<option value="">Nenhuma</option>' : '<option value="">Selecione...</option>';
    db.trilhas.forEach(t => { const o = document.createElement('option'); o.value = t.id; o.text = t.titulo; el.appendChild(o); });
    if (cur) el.value = cur;
  });
}

// ============================================================
// USUÁRIOS
// ============================================================
document.getElementById('form-usuario').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-usuario')) return;
  const email = document.getElementById('usr-email').value.trim();
  if (db.usuarios.find(u => u.email.toLowerCase() === email.toLowerCase())) { showToast('E-mail já cadastrado!','error'); document.getElementById('usr-email').classList.add('is-invalid'); return; }
  const senha = document.getElementById('usr-senha').value;
  if (senha.length < 6) { document.getElementById('usr-senha').classList.add('is-invalid'); return; }
  db.usuarios.push(new Usuario(document.getElementById('usr-nome').value.trim(), email, btoa(senha)));
  document.getElementById('form-usuario').reset();
  renderUsuarios();
  populateUsuariosAll();
  populateCursoForm();
  refreshDashboard();
  showToast('Usuário cadastrado!');
});

function renderUsuarios() {
  const tbody = document.getElementById('tbody-usuarios');
  if (!db.usuarios.length) { tbody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-people"></i><div class="mt-2">Nenhum usuário</div></div></td></tr>'; return; }
  tbody.innerHTML = db.usuarios.map(u => {
    const mats = db.matriculas.filter(m => m.idUsuario === u.id).length;
    return `<tr>
      <td style="color:var(--muted);font-size:.75rem">#${u.id}</td>
      <td><strong>${u.nomeCompleto}</strong></td>
      <td style="font-size:.85rem">${u.email}</td>
      <td style="font-size:.83rem;color:var(--muted)">${formatDate(u.dataCadastro)}</td>
      <td><span class="badge" style="background:rgba(52,211,153,.15);color:var(--accent3)">${mats}</span></td>
      <td><button class="btn-danger-custom" onclick="deleteItem('usuarios',${u.id},renderUsuarios)"><i class="bi bi-trash"></i></button></td>
    </tr>`;
  }).join('');
}

function populateUsuariosAll() {
  ['mat-usuario','prog-usuario','av-usuario','cert-usuario','ass-usuario'].forEach(id => {
    populateSelect(id, db.usuarios, 'id', u => u.nomeCompleto);
  });
}

// ============================================================
// MATRÍCULAS
// ============================================================
document.getElementById('form-matricula').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-matricula')) return;
  const idU = +document.getElementById('mat-usuario').value;
  const idC = +document.getElementById('mat-curso').value;
  if (db.matriculas.find(m => m.idUsuario === idU && m.idCurso === idC)) { showToast('Usuário já matriculado neste curso!','error'); return; }
  db.matriculas.push(new Matricula(idU, idC, document.getElementById('mat-data').value || new Date().toISOString().split('T')[0]));
  document.getElementById('form-matricula').reset();
  renderMatriculas();
  renderUsuarios();
  refreshDashboard();
  showToast('Matrícula realizada!');
});

function renderMatriculas() {
  const tbody = document.getElementById('tbody-matriculas');
  if (!db.matriculas.length) { tbody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-journal-check"></i><div class="mt-2">Nenhuma matrícula</div></div></td></tr>'; return; }
  tbody.innerHTML = db.matriculas.map(m => `<tr>
    <td style="color:var(--muted);font-size:.75rem">#${m.id}</td>
    <td>${getNome(db.usuarios,m.idUsuario,'nomeCompleto')}</td>
    <td>${getNome(db.cursos,m.idCurso,'titulo')}</td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(m.dataMatricula)}</td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(m.dataConclusao)}</td>
    <td><button class="btn-danger-custom" onclick="deleteItem('matriculas',${m.id},renderMatriculas)"><i class="bi bi-trash"></i></button></td>
  </tr>`).join('');
}

// ============================================================
// PROGRESSO
// ============================================================
document.getElementById('form-progresso').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-progresso')) return;
  const idU = +document.getElementById('prog-usuario').value;
  const idA = +document.getElementById('prog-aula').value;
  const idx = db.progresso.findIndex(p => p.idUsuario === idU && p.idAula === idA);
  const novo = new ProgressoAula(idU, idA, document.getElementById('prog-status').value, document.getElementById('prog-data').value);
  if (idx >= 0) db.progresso[idx] = novo; else db.progresso.push(novo);
  document.getElementById('form-progresso').reset();
  renderProgresso();
  showToast('Progresso registrado!');
});

function renderProgresso() {
  const tbody = document.getElementById('tbody-progresso');
  if (!db.progresso.length) { tbody.innerHTML = '<tr><td colspan="4"><div class="empty-state"><i class="bi bi-bar-chart"></i><div class="mt-2">Nenhum progresso</div></div></td></tr>'; return; }
  tbody.innerHTML = db.progresso.map(p => `<tr>
    <td>${getNome(db.usuarios,p.idUsuario,'nomeCompleto')}</td>
    <td style="font-size:.85rem">${getNome(db.aulas,p.idAula,'titulo')}</td>
    <td><span class="badge" style="background:rgba(52,211,153,.15);color:var(--accent3);border-radius:6px;font-size:.72rem;padding:.25rem .6rem">${p.status}</span></td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(p.dataConclusao)}</td>
  </tr>`).join('');
}

// ============================================================
// AVALIAÇÕES
// ============================================================
document.getElementById('form-avaliacao').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-avaliacao')) return;
  const nota = +document.getElementById('av-nota').value;
  if (nota < 1 || nota > 5) { document.getElementById('av-nota').classList.add('is-invalid'); return; }
  db.avaliacoes.push(new Avaliacao(
    +document.getElementById('av-usuario').value,
    +document.getElementById('av-curso').value,
    nota,
    document.getElementById('av-comentario').value.trim()
  ));
  document.getElementById('form-avaliacao').reset();
  renderAvaliacoes();
  showToast('Avaliação registrada!');
});

function renderAvaliacoes() {
  const tbody = document.getElementById('tbody-avaliacoes');
  if (!db.avaliacoes.length) { tbody.innerHTML = '<tr><td colspan="5"><div class="empty-state"><i class="bi bi-star"></i><div class="mt-2">Nenhuma avaliação</div></div></td></tr>'; return; }
  tbody.innerHTML = db.avaliacoes.map(a => `<tr>
    <td>${getNome(db.usuarios,a.idUsuario,'nomeCompleto')}</td>
    <td style="font-size:.85rem">${getNome(db.cursos,a.idCurso,'titulo')}</td>
    <td style="color:var(--warn)">${starRating(a.nota)}</td>
    <td style="font-size:.83rem;color:var(--muted)">${a.comentario || '-'}</td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(a.dataAvaliacao)}</td>
  </tr>`).join('');
}

// ============================================================
// CERTIFICADOS
// ============================================================
document.getElementById('form-certificado').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-certificado')) return;
  db.certificados.push(new Certificado(
    +document.getElementById('cert-usuario').value,
    +document.getElementById('cert-curso').value,
    +document.getElementById('cert-trilha').value || null
  ));
  document.getElementById('form-certificado').reset();
  renderCertificados();
  showToast('Certificado emitido!');
});

function renderCertificados() {
  const grid = document.getElementById('grid-certificados');
  if (!db.certificados.length) { grid.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-award"></i><div class="mt-2">Nenhum certificado emitido</div></div></div>'; return; }
  grid.innerHTML = db.certificados.map(c => `
    <div class="col-12 col-md-6">
      <div class="cert-card">
        <div style="color:var(--muted);font-size:.72rem;text-transform:uppercase;letter-spacing:.1em">Certificado de Conclusão</div>
        <div style="font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;margin:.5rem 0">${getNome(db.cursos,c.idCurso,'titulo')}</div>
        <div style="font-size:.87rem;margin-bottom:.8rem">${getNome(db.usuarios,c.idUsuario,'nomeCompleto')}</div>
        ${c.idTrilha ? `<div style="font-size:.78rem;color:var(--accent2);margin-bottom:.5rem">Trilha: ${getNome(db.trilhas,c.idTrilha,'titulo')}</div>` : ''}
        <div class="cert-code">${c.codigoVerificacao}</div>
        <div style="color:var(--muted);font-size:.75rem;margin-top:.4rem">Emitido em ${formatDate(c.dataEmissao)}</div>
        <button class="btn-danger-custom mt-2" onclick="deleteItem('certificados',${c.id},renderCertificados)"><i class="bi bi-trash"></i></button>
      </div>
    </div>`).join('');
}

// ============================================================
// PLANOS
// ============================================================
document.getElementById('form-plano').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-plano')) return;
  db.planos.push(new Plano(
    document.getElementById('plano-nome').value.trim(),
    document.getElementById('plano-desc').value.trim(),
    +document.getElementById('plano-preco').value,
    +document.getElementById('plano-duracao').value
  ));
  document.getElementById('form-plano').reset();
  renderPlanos();
  populatePlanosAll();
  showToast('Plano criado!');
});

function renderPlanos() {
  const grid = document.getElementById('grid-planos');
  if (!db.planos.length) { grid.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-credit-card"></i><div class="mt-2">Nenhum plano</div></div></div>'; return; }
  grid.innerHTML = db.planos.map(p => `
    <div class="col-12 col-md-6">
      <div class="plan-card">
        <div class="plan-name">${p.nome}</div>
        <div class="plan-price">R$${(+p.preco).toFixed(2)}</div>
        <div style="color:var(--muted);font-size:.82rem;margin:.5rem 0">${p.duracaoMeses} ${p.duracaoMeses>1?'meses':'mês'}</div>
        <div style="color:var(--muted);font-size:.82rem">${p.descricao || ''}</div>
        <button class="btn-danger-custom mt-3" onclick="deleteItem('planos',${p.id},renderPlanos)"><i class="bi bi-trash"></i></button>
      </div>
    </div>`).join('');
}

function populatePlanosAll() {
  populateSelect('ass-plano', db.planos, 'id', p => `${p.nome} — R$${(+p.preco).toFixed(2)}`);
}

// ============================================================
// ASSINATURAS
// ============================================================
function previewAssinatura() {
  const idPlano = document.getElementById('ass-plano').value;
  const inicio = document.getElementById('ass-inicio').value;
  const preview = document.getElementById('preview-ass');
  if (!idPlano || !inicio) { preview.style.display = 'none'; return; }
  const plano = getById(db.planos, idPlano);
  if (!plano) { preview.style.display = 'none'; return; }
  const d = new Date(inicio);
  d.setMonth(d.getMonth() + +plano.duracaoMeses);
  document.getElementById('preview-ass-fim').textContent = formatDate(d.toISOString().split('T')[0]);
  preview.style.display = 'block';
}

document.getElementById('form-assinatura').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm('form-assinatura')) return;
  const plano = getById(db.planos, document.getElementById('ass-plano').value);
  const inicio = document.getElementById('ass-inicio').value;
  const d = new Date(inicio);
  d.setMonth(d.getMonth() + +plano.duracaoMeses);
  const fim = d.toISOString().split('T')[0];
  db.assinaturas.push(new Assinatura(+document.getElementById('ass-usuario').value, +plano.id, inicio, fim));
  document.getElementById('form-assinatura').reset();
  document.getElementById('preview-ass').style.display = 'none';
  renderAssinaturas();
  populateAssinaturasAll();
  showToast('Assinatura criada!');
});

function renderAssinaturas() {
  const tbody = document.getElementById('tbody-assinaturas');
  if (!db.assinaturas.length) { tbody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-repeat"></i><div class="mt-2">Nenhuma assinatura</div></div></td></tr>'; return; }
  tbody.innerHTML = db.assinaturas.map(a => `<tr>
    <td style="color:var(--muted);font-size:.75rem">#${a.id}</td>
    <td>${getNome(db.usuarios,a.idUsuario,'nomeCompleto')}</td>
    <td>${getNome(db.planos,a.idPlano,'nome')}</td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(a.dataInicio)}</td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(a.dataFim)}</td>
    <td><button class="btn-danger-custom" onclick="deleteItem('assinaturas',${a.id},renderAssinaturas)"><i class="bi bi-trash"></i></button></td>
  </tr>`).join('');
}

function populateAssinaturasAll() {
  const el = document.getElementById('pag-assinatura');
  if (!el) return;
  el.innerHTML = '<option value="">Selecione...</option>';
  db.assinaturas.forEach(a => {
    const o = document.createElement('option');
    o.value = a.id;
    o.text = `#${a.id} — ${getNome(db.usuarios,a.idUsuario,'nomeCompleto')} (${getNome(db.planos,a.idPlano,'nome')})`;
    el.appendChild(o);
  });
}

// ============================================================
// PAGAMENTOS
// ============================================================
function gerarIdTransacao() {
  const id = 'TXN-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2,4).toUpperCase();
  document.getElementById('pag-id-trans-val').value = id;
  document.getElementById('pag-id-trans').style.display = 'block';
}

document.getElementById('form-pagamento').addEventListener('submit', e => {
  e.preventDefault();
  const idTrans = document.getElementById('pag-id-trans-val').value;
  if (!idTrans) { showToast('Gere o ID da Transação primeiro!','error'); return; }
  if (!validateForm('form-pagamento')) return;
  db.pagamentos.push(new Pagamento(
    +document.getElementById('pag-assinatura').value,
    +document.getElementById('pag-valor').value,
    document.getElementById('pag-data').value,
    document.getElementById('pag-metodo').value,
    idTrans
  ));
  document.getElementById('form-pagamento').reset();
  document.getElementById('pag-id-trans').style.display = 'none';
  renderPagamentos();
  refreshDashboard();
  showToast('Pagamento confirmado!');
});

function renderPagamentos() {
  const tbody = document.getElementById('tbody-pagamentos');
  if (!db.pagamentos.length) { tbody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-cash-coin"></i><div class="mt-2">Nenhum pagamento</div></div></td></tr>'; return; }
  tbody.innerHTML = db.pagamentos.map(p => `<tr>
    <td style="color:var(--muted);font-size:.75rem">#${p.id}</td>
    <td style="font-size:.83rem">Ass. #${p.idAssinatura}</td>
    <td style="color:var(--accent3);font-weight:600">R$${(+p.valorPago).toFixed(2)}</td>
    <td style="font-size:.83rem">${p.metodoPagamento}</td>
    <td style="font-family:monospace;font-size:.75rem;color:var(--accent)">${p.idTransacaoGateway}</td>
    <td style="font-size:.83rem;color:var(--muted)">${formatDate(p.dataPagamento)}</td>
  </tr>`).join('');
}

// ============================================================
// DELETE GENÉRICO
// ============================================================
function deleteItem(table, id, renderFn) {
  db[table] = db[table].filter(x => x.id !== id);
  renderFn();
  refreshDashboard();
  showToast('Item removido.', 'success');
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Seed initial data for demo
  const cats = [
    new Categoria('Programação', 'Linguagens e frameworks'),
    new Categoria('Design', 'UI/UX e gráfico'),
    new Categoria('Dados', 'Data Science e BI'),
  ];
  cats.forEach(c => db.categorias.push(c));

  const users = [
    new Usuario('Ana Silva', 'ana@email.com', btoa('123456')),
    new Usuario('João Costa', 'joao@email.com', btoa('123456')),
  ];
  users.forEach(u => db.usuarios.push(u));

  const planos = [
    new Plano('Básico', 'Acesso a cursos básicos', 29.90, 1),
    new Plano('Pro', 'Acesso ilimitado', 79.90, 6),
    new Plano('Anual', 'Melhor custo-benefício', 149.90, 12),
  ];
  planos.forEach(p => db.planos.push(p));

  // Render initial states
  renderCategorias();
  renderUsuarios();
  renderModulos();
  renderAulas();
  renderTrilhas();
  renderMatriculas();
  renderProgresso();
  renderAvaliacoes();
  renderCertificados();
  renderPlanos();
  renderAssinaturas();
  renderPagamentos();
  populateCategoriasAll();
  populateCursosAll();
  populateModulosAll();
  populateAulasAll();
  populateUsuariosAll();
  populatePlanosAll();
  populateTrilhasAll();
  refreshDashboard();
  navigate('dashboard');

  // Set today's date on date fields
  const today = new Date().toISOString().split('T')[0];
  ['mat-data','prog-data','pag-data','ass-inicio','curso-data-pub'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = today;
  });
});

// ============================================================
// SIDEBAR MOBILE CONTROLS
// ============================================================
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

// Close sidebar on nav click in mobile
document.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) closeSidebar();
  });
});

// Update mobile user count badge
const _origRefreshDashboard = refreshDashboard;
function refreshDashboard() {
  _origRefreshDashboard();
  const mc = document.getElementById('userCountMobile');
  if (mc) mc.textContent = db.usuarios.length + ' usr';
}

// Update bottom nav active state
function updateBottomNav(page) {
  document.querySelectorAll('.bottom-nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

const _origNavigate = navigate;
window.navigate = function(page) {
  _origNavigate(page);
  updateBottomNav(page);
};

// ============================================================
// INIT (DADOS SIMULADOS PARA APRESENTAÇÃO)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Categorias
  const cats = [
    new Categoria('Programação', 'Linguagens, frameworks e automação'),
    new Categoria('Design', 'UI/UX e gráfico'),
    new Categoria('Inteligência Artificial', 'Visão Computacional e Machine Learning'),
  ];
  cats.forEach(c => db.categorias.push(c));

  // 2. Usuários (Instrutores e Alunos)
  const users = [
    new Usuario('Ana Silva', 'ana@email.com', btoa('123456')), // ID 1
    new Usuario('João Costa', 'joao@email.com', btoa('123456')), // ID 2
    new Usuario('Lucas Pacheco', 'lucas@email.com', btoa('123456')), // ID 3
    new Usuario('Hiorrana', 'hiorrana@email.com', btoa('123456')), // ID 4
    new Usuario('Lorena', 'lorena@email.com', btoa('123456')), // ID 5
    new Usuario('Vit', 'vit@email.com', btoa('123456')), // ID 6
    new Usuario('Paula', 'paula@email.com', btoa('123456')), // ID 7
    new Usuario('Jolly', 'jolly@email.com', btoa('123456')), // ID 8
  ];
  users.forEach(u => db.usuarios.push(u));

  // 3. Planos
  const planos = [
    new Plano('Básico', 'Acesso a cursos básicos', 29.90, 1),
    new Plano('Pro', 'Acesso ilimitado', 79.90, 6),
    new Plano('Anual', 'Melhor custo-benefício', 149.90, 12),
  ];
  planos.forEach(p => db.planos.push(p));

  // 4. Cursos
  const c1 = new Curso('Automação e Web Scraping com Python', 'Aprenda extração de dados e automação web.', 3, 1, 'Intermediário', 3, 5.5, '2026-03-10');
  const c2 = new Curso('Detecção de Objetos com YOLO', 'Treinamento de modelos, curadoria de datasets e análise.', 3, 3, 'Avançado', 4, 8.0, '2026-04-05');
  const c3 = new Curso('Fullstack React & Node.js', 'Construa aplicações web modernas do zero.', 1, 1, 'Iniciante', 2, 4.0, '2026-04-12');
  const c4 = new Curso('Sistemas Operacionais em C', 'Process forking e memória compartilhada.', 2, 1, 'Avançado', 0, 10.0, '2026-04-20');
  [c1, c2, c3, c4].forEach(c => db.cursos.push(c));

  // 5. Módulos
  const m1 = new Modulo(c1.id, 'Fundamentos de Scraping', 1);
  const m2 = new Modulo(c1.id, 'Técnicas Avançadas', 2);
  const m3 = new Modulo(c2.id, 'Arquitetura YOLO e Datasets', 1);
  const m4 = new Modulo(c2.id, 'Métricas e Avaliação de Modelos', 2);
  const m5 = new Modulo(c3.id, 'Introdução ao React', 1);
  [m1, m2, m3, m4, m5].forEach(m => db.modulos.push(m));

  // 6. Aulas
  const aulas = [
    new Aula(m1.id, 'Setup do Ambiente e Selenium Básico', 'Vídeo', '', 25, 1),
    new Aula(m1.id, 'Crawling vs Scraping na Prática', 'Texto', '', 15, 2),
    new Aula(m2.id, 'Bypass com Undetected Chromedriver', 'Vídeo', '', 40, 1),
    
    new Aula(m3.id, 'Evolução do YOLO (v10 a v12)', 'Vídeo', '', 35, 1),
    new Aula(m3.id, 'Posicionamento Aleatório em Dados Sintéticos', 'Texto', '', 20, 2),
    new Aula(m4.id, 'Entendendo a métrica mAP@0.5', 'Vídeo', '', 30, 1),
    new Aula(m4.id, 'IA aplicada ao Controle de Pragas Urbanas', 'Vídeo', '', 45, 2),

    new Aula(m5.id, 'Criando componentes visuais', 'Vídeo', '', 25, 1),
    new Aula(m5.id, 'Integração de APIs com FastAPI e React', 'Texto', '', 15, 2)
  ];
  aulas.forEach(a => db.aulas.push(a));

  // 7. Matrículas Aleatórias
  db.matriculas.push(new Matricula(4, c1.id, '2026-04-20'));
  db.matriculas.push(new Matricula(5, c2.id, '2026-04-22'));
  db.matriculas.push(new Matricula(6, c2.id, '2026-04-24'));
  db.matriculas.push(new Matricula(7, c3.id, '2026-04-25'));
  db.matriculas.push(new Matricula(8, c3.id, '2026-04-26'));
  db.matriculas.push(new Matricula(4, c2.id, '2026-04-27'));

  // 8. Alguns Pagamentos Iniciais para a Receita aparecer no Dashboard
  db.assinaturas.push(new Assinatura(4, 1, '2026-04-20', '2026-05-20')); // Hiorrana no Básico
  db.assinaturas.push(new Assinatura(5, 2, '2026-04-22', '2026-10-22')); // Lorena no Pro
  db.pagamentos.push(new Pagamento(1, 29.90, '2026-04-20', 'PIX', 'TXN-A1B2C3'));
  db.pagamentos.push(new Pagamento(2, 79.90, '2026-04-22', 'Cartão de Crédito', 'TXN-X9Y8Z7'));

  // Renderizar o estado da aplicação
  renderCategorias();
  renderUsuarios();
  renderModulos();
  renderAulas();
  renderTrilhas();
  renderMatriculas();
  renderProgresso();
  renderAvaliacoes();
  renderCertificados();
  renderPlanos();
  renderAssinaturas();
  renderPagamentos();
  
  populateCategoriasAll();
  populateCursosAll();
  populateModulosAll();
  populateAulasAll();
  populateUsuariosAll();
  populatePlanosAll();
  populateTrilhasAll();
  
  refreshDashboard();
  navigate('dashboard');

  // Ajustar campos de data para o dia atual
  const today = new Date().toISOString().split('T')[0];
  ['mat-data','prog-data','pag-data','ass-inicio','curso-data-pub'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = today;
  });
});