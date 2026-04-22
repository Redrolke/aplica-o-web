!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Robux Manager</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Exo+2:wght@300;400;600;700&display=swap" rel="stylesheet" />
  <style>

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:     #060B18;
      --card:   #0C1426;
      --border: #162040;
      --acc:    #00C8FF;
      --gold:   #FFB300;
      --red:    #FF3A3A;
      --green:  #00E676;
      --muted:  #6B849E;
      --text:   #E0EAF5;
    }
    html, body {
      height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: 'Exo 2', sans-serif;
    }
    input, select, button { font-family: 'Exo 2', sans-serif; }
    input, select { outline: none; }
    button { cursor: pointer; border: none; transition: filter .15s, transform .1s; }
    button:hover  { filter: brightness(1.12); }
    button:active { transform: scale(.97); }
    input:focus {
      border-color: var(--acc) !important;
      box-shadow: 0 0 0 3px #00C8FF22 !important;
    }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--card); }
    ::-webkit-scrollbar-thumb { background: #00C8FF44; border-radius: 2px; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    @keyframes glow   { 0%,100% { opacity:.3; } 50% { opacity:.6; } }
    @keyframes spin   { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
    .fade-up { animation: fadeUp .35s ease both; }
    .spinner {
      display: inline-block;
      width: 16px; height: 16px;
      border: 2px solid #00000044;
      border-top-color: #000;
      border-radius: 50%;
      animation: spin .7s linear infinite;
      vertical-align: middle;
    }
    .spinner-light {
      border-color: #00C8FF33;
      border-top-color: var(--acc);
    }

    #page-login {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .login-grid {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(#16204040 1px, transparent 1px),
        linear-gradient(90deg, #16204040 1px, transparent 1px);
      background-size: 44px 44px;
    }
    .login-blob {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }
    .login-card {
      position: relative;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 44px 38px;
      width: 100%;
      max-width: 380px;
      box-shadow: 0 0 80px #00C8FF0C;
    }
    .login-logo {
      text-align: center;
      margin-bottom: 32px;
    }
    .login-icon {
      width: 58px; height: 58px;
      border-radius: 13px;
      background: linear-gradient(135deg, #00C8FF, #005E80);
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 13px;
      font-size: 26px;
      box-shadow: 0 4px 24px #00C8FF44;
    }
    .login-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 18px;
      font-weight: 900;
      letter-spacing: 3px;
      color: var(--text);
    }
    .login-sub {
      font-size: 10px;
      color: var(--muted);
      margin-top: 4px;
      letter-spacing: 2px;
    }
    .field-label {
      display: block;
      font-size: 10px;
      color: var(--muted);
      letter-spacing: 1.5px;
      text-transform: uppercase;
      margin-bottom: 7px;
    }
    .field-input {
      width: 100%;
      background: #08111F;
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 12px 15px;
      color: var(--text);
      font-size: 14px;
      transition: border-color .2s, box-shadow .2s;
      margin-bottom: 18px;
    }
    .btn-login {
      width: 100%;
      background: linear-gradient(135deg, #00C8FF, #0083A8);
      color: #001A24;
      font-weight: 800;
      font-size: 14px;
      padding: 14px;
      border-radius: 9px;
      letter-spacing: 1.5px;
      display: flex; align-items: center; justify-content: center; gap: 8px;
    }
    .btn-login:disabled { opacity: .6; pointer-events: none; }
    .error-box {
      background: #FF3A3A14;
      border: 1px solid #FF3A3A40;
      border-radius: 8px;
      padding: 10px 14px;
      font-size: 13px;
      color: #FF8888;
      margin-bottom: 18px;
      display: none;
    }

    #page-dash { display: none; min-height: 100vh; }

    .topbar {
      background: var(--card);
      border-bottom: 1px solid var(--border);
      padding: 0 24px;
      height: 62px;
      display: flex; align-items: center; justify-content: space-between;
      position: sticky; top: 0; z-index: 10;
    }
    .topbar-left { display: flex; align-items: center; gap: 12px; }
    .topbar-icon {
      width: 38px; height: 38px; border-radius: 9px;
      background: linear-gradient(135deg, #00C8FF, #005E80);
      display: flex; align-items: center; justify-content: center; font-size: 18px;
    }
    .topbar-title {
      font-family: 'Orbitron', sans-serif;
      font-weight: 900; font-size: 13px; letter-spacing: 2.5px;
    }
    .topbar-right { display: flex; align-items: center; gap: 14px; }
    .user-badge { display: flex; align-items: center; gap: 9px; }
    .user-avatar {
      width: 34px; height: 34px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center; font-size: 15px;
    }
    .user-name { font-size: 12px; font-weight: 700; letter-spacing: .5px; text-transform: uppercase; }
    .user-role { font-size: 10px; color: var(--muted); letter-spacing: .5px; text-transform: uppercase; }
    .divider-v { width: 1px; height: 32px; background: var(--border); }
    .btn-logout {
      background: transparent; color: var(--muted); font-size: 12px;
      padding: 7px 14px; border-radius: 7px; border: 1px solid var(--border); letter-spacing: .5px;
    }

    .perm-banner {
      border-bottom-width: 1px;
      border-bottom-style: solid;
      padding: 9px 24px;
      display: flex; align-items: center; gap: 8px; font-size: 12px;
    }
    .perm-label { font-weight: 700; font-size: 13px; }

    .main { padding: 24px; max-width: 940px; margin: 0 auto; }

    .tabs {
      display: flex; gap: 2px;
      border-bottom: 1px solid var(--border); margin-bottom: 22px;
    }
    .tab-btn {
      background: transparent; color: var(--muted);
      font-size: 13px; font-weight: 600;
      padding: 10px 18px; border-radius: 8px 8px 0 0;
      border-bottom: 2px solid transparent; letter-spacing: .5px;
      transition: color .2s, border-color .2s;
    }
    .tab-btn.active { color: var(--acc); border-bottom-color: var(--acc); }

    .tab-panel { display: none; }
    .tab-panel.active { display: block; }

    .table-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 13px; overflow: hidden;
    }
    .table-header {
      padding: 13px 20px;
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
    }
    .table-header-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
      color: var(--muted); text-transform: uppercase;
    }
    .table-header-count { font-size: 12px; color: var(--muted); }

    table { width: 100%; border-collapse: collapse; }
    thead th {
      padding: 10px 20px; text-align: left;
      font-size: 10px; color: var(--muted); letter-spacing: 1.3px;
      text-transform: uppercase; font-weight: 600;
    }
    tbody tr { transition: background .12s; border-bottom: 1px solid var(--border); }
    tbody tr:last-child { border-bottom: none; }
    tbody tr:hover { background: #0F1E3C; }
    tbody td { padding: 14px 20px; }

    .pkg-cell { display: flex; align-items: center; gap: 10px; }
    .pkg-icon {
      width: 34px; height: 34px; border-radius: 9px;
      background: #00C8FF12; border: 1px solid #00C8FF28;
      display: flex; align-items: center; justify-content: center; font-size: 16px;
    }
    .pkg-name { font-size: 13px; font-weight: 600; }
    .td-valor { font-size: 13px; font-weight: 700; color: var(--gold); }
    .td-data  { font-size: 12px; color: var(--muted); }
    .status-badge {
      font-size: 11px; font-weight: 700; padding: 4px 11px; border-radius: 20px;
    }
    .status-done    { background: #00E67618; color: var(--green); border: 1px solid #00E67640; }
    .status-pending { background: #FFB30018; color: var(--gold);  border: 1px solid #FFB30040; }
    .btn-del {
      background: #FF3A3A12; color: var(--red);
      border: 1px solid #FF3A3A28; border-radius: 7px;
      padding: 5px 11px; font-size: 12px;
      display: inline-flex; align-items: center; gap: 5px;
    }
    .btn-del:disabled { opacity: .5; pointer-events: none; }

    .btn-add {
      background: linear-gradient(135deg, #FFB300, #CC8A00);
      color: #1A0A00; font-weight: 800; font-size: 13px;
      padding: 10px 20px; border-radius: 9px; letter-spacing: .5px;
      display: inline-flex; align-items: center; gap: 7px;
      margin-bottom: 16px;
    }
    .add-form {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 12px; padding: 20px; margin-bottom: 16px;
      display: none;
    }
    .add-form.open { display: block; animation: fadeUp .3s ease; }
    .add-form-title {
      font-size: 12px; font-weight: 700; color: var(--gold);
      letter-spacing: 1px; text-transform: uppercase; margin-bottom: 14px;
    }
    .add-form-grid {
      display: grid; grid-template-columns: 1fr 140px auto; gap: 12px; align-items: end;
    }
    .form-select {
      width: 100%; background: #08111F; border: 1px solid var(--border);
      border-radius: 8px; padding: 11px 13px; color: var(--text); font-size: 13px;
    }
    .add-form-btns { display: flex; gap: 8px; }
    .btn-save {
      background: linear-gradient(135deg, #FFB300, #CC8A00); color: #1A0A00;
      font-weight: 800; font-size: 13px; padding: 11px 18px; border-radius: 8px;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-cancel-add {
      background: transparent; color: var(--muted); font-size: 13px;
      padding: 11px 14px; border-radius: 8px; border: 1px solid var(--border);
    }

    .info-box {
      margin-top: 16px; padding: 14px;
      background: #00C8FF08; border: 1px solid #00C8FF22;
      border-radius: 9px; display: flex; gap: 10px; align-items: flex-start;
    }
    .info-box-icon { font-size: 17px; flex-shrink: 0; }
    .info-box-title { font-size: 12px; font-weight: 700; color: var(--acc); margin-bottom: 4px; }
    .info-box-text  { font-size: 12px; color: var(--muted); line-height: 1.6; }

    .table-empty {
      padding: 44px; text-align: center; color: var(--muted); font-size: 14px;
      display: flex; align-items: center; justify-content: center; gap: 10px;
    }

    .code-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 13px; overflow: hidden; margin-bottom: 16px;
    }
    .code-header {
      padding: 12px 20px; border-bottom: 1px solid var(--border);
      background: #08111F;
      display: flex; align-items: center; justify-content: space-between;
    }
    .code-header-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 11px; letter-spacing: 1.5px; color: var(--muted);
    }
    .code-header-tag { font-size: 11px; color: #00C8FF66; }
    .code-body {
      padding: 22px; font-size: 12.5px; line-height: 1.9;
      overflow-x: auto; font-family: 'Courier New', monospace; color: #8BB8D8;
    }
    .k  { color: #6BE0F0; } 
    .v  { color: var(--gold); } 
    .cm { color: var(--muted); } 
    .g  { color: var(--green); } 
    .go { color: var(--gold);  } 

    .perm-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
    .perm-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 11px; padding: 16px;
    }
    .perm-node { font-family: 'Courier New',monospace; font-size: 11px; color: var(--acc); margin-bottom: 12px; }
    .perm-row  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .perm-row:last-child { margin-bottom: 0; }
    .perm-key { font-size: 10px; color: var(--muted); letter-spacing: 1px; font-weight: 600; }
    .perm-val { font-size: 11px; font-weight: 700; }

    .node-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
    .node-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 11px; padding: 18px;
    }
    .node-icon { font-size: 22px; margin-bottom: 10px; }
    .node-path { font-family: 'Courier New',monospace; font-size: 12px; margin-bottom: 8px; }
    .node-desc { font-size: 12px; color: var(--muted); line-height: 1.65; }

    .warn-banner {
      background: #FF9A0010; border: 1px solid #FF9A0030; border-radius: 9px;
      padding: 14px; margin-bottom: 16px; display: flex; gap: 10px;
      align-items: flex-start; font-size: 12px; color: var(--muted);
    }

    @media (max-width: 600px) {
      .add-form-grid { grid-template-columns: 1fr; }
      .perm-grid, .node-grid { grid-template-columns: 1fr; }
      .topbar-title { display: none; }
    }
  </style>
</head>
<body>

<div id="page-login">
  <div class="login-grid"></div>
  <div class="login-blob" style="width:380px;height:380px;background:radial-gradient(circle,#00C8FF18,transparent 70%);top:5%;left:5%;animation:glow 5s infinite;"></div>
  <div class="login-blob" style="width:460px;height:460px;background:radial-gradient(circle,#FFB30012,transparent 70%);bottom:5%;right:5%;animation:glow 6s infinite 1.5s;"></div>

  <div class="login-card fade-up">
    <div class="login-logo">
      <div class="login-icon">◈</div>
      <div class="login-title">ROBUX MANAGER</div>
      <div class="login-sub">FIREBASE SYSTEM</div>
    </div>

    <div class="error-box" id="login-error"></div>

    <label class="field-label" for="f-user">Usuário</label>
    <input class="field-input" type="text" id="f-user" placeholder="Digite seu usuário" autocomplete="username" />

    <label class="field-label" for="f-pass">Senha</label>
    <input class="field-input" type="password" id="f-pass" placeholder="••••••••" autocomplete="current-password" style="margin-bottom:24px;" />

    <button class="btn-login" id="btn-login" onclick="doLogin()">ENTRAR</button>
  </div>
</div>

<div id="page-dash">

  <div class="topbar">
    <div class="topbar-left">
      <div class="topbar-icon">◈</div>
      <span class="topbar-title">ROBUX MANAGER</span>
    </div>
    <div class="topbar-right">
      <div class="user-badge">
        <div class="user-avatar" id="dash-avatar"></div>
        <div>
          <div class="user-name" id="dash-uname"></div>
          <div class="user-role" id="dash-urole"></div>
        </div>
      </div>
      <div class="divider-v"></div>
      <button class="btn-logout" onclick="doLogout()">SAIR</button>
    </div>
  </div>

  <div class="perm-banner" id="perm-banner">
    <span class="perm-label" id="perm-label"></span>
    <span id="perm-desc"></span>
  </div>

  <div class="main">

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab('data')">📦&nbsp; Compras</button>
      <button class="tab-btn"        onclick="switchTab('rules')">🔒&nbsp; Regras</button>
      <button class="tab-btn"        onclick="switchTab('struct')">🗂&nbsp; Estrutura DB</button>
    </div>

    <div class="tab-panel active" id="tab-data">

      <div id="admin-add-section" style="display:none;">
        <button class="btn-add" id="btn-show-add" onclick="toggleAddForm(true)">＋ Adicionar Compra</button>
        <div class="add-form" id="add-form">
          <div class="add-form-title">Nova Compra</div>
          <div class="add-form-grid">
            <div>
              <label class="field-label">Pacote</label>
              <select class="form-select" id="sel-pkg">
                <option value="0">400 Robux — R$ 14,90</option>
                <option value="1">800 Robux — R$ 27,90</option>
                <option value="2">1.700 Robux — R$ 54,90</option>
                <option value="3">4.500 Robux — R$ 134,90</option>
              </select>
            </div>
            <div>
              <label class="field-label">Status</label>
              <select class="form-select" id="sel-status">
                <option>Concluído</option>
                <option>Pendente</option>
              </select>
            </div>
            <div class="add-form-btns">
              <button class="btn-save" id="btn-save" onclick="addRow()">Salvar</button>
              <button class="btn-cancel-add" onclick="toggleAddForm(false)">✕</button>
            </div>
          </div>
        </div>
      </div>

      <div class="table-card">
        <div class="table-header">
          <span class="table-header-title">Compras de Robux</span>
          <span class="table-header-count" id="row-count">0 registros</span>
        </div>
        <div id="table-body-wrap">
          <div class="table-empty">
            <span class="spinner spinner-light"></span> Carregando...
          </div>
        </div>
      </div>

      <div class="info-box" id="user-info-box" style="display:none;">
        <span class="info-box-icon">ℹ️</span>
        <div>
          <div class="info-box-title">Permissão de leitura ativa</div>
          <div class="info-box-text">
            Como <strong style="color:var(--text)">usuário</strong>, você pode visualizar todos os registros.
            Operações de escrita (adicionar / remover) são restritas ao
            <strong style="color:var(--gold)">admin</strong> pelas Firebase Security Rules.
          </div>
        </div>
      </div>
    </div>

    <div class="tab-panel" id="tab-rules">
      <div class="warn-banner">
        <span>⚠️</span>
        <span>Configure essas regras em <strong style="color:var(--text)">Firebase Console → Realtime Database → Rules</strong> para aplicar o controle de acesso no servidor.</span>
      </div>
      <div class="code-card">
        <div class="code-header">
          <span class="code-header-title">FIREBASE SECURITY RULES</span>
          <span class="code-header-tag">JSON</span>
        </div>
        <pre class="code-body">{
  <span class="k">"rules"</span>: {

    <span class="k">"users"</span>: {
      <span class="cm">"$uid"</span>: {
        <span class="k">".read"</span>:  <span class="g">"$uid === auth.uid"</span>,
        <span class="k">".write"</span>: <span class="g">"$uid === auth.uid"</span>
      }
    },

    <span class="k">"robux-purchases"</span>: {
      <span class="k">".read"</span>:  <span class="g">"auth != null"</span>,
      <span class="k">".write"</span>: <span class="go">"root.child('users').child(auth.uid)
               .child('role').val() === 'admin'"</span>
    },

    <span class="k">"admin-data"</span>: {
      <span class="k">".read"</span>:  <span class="go">"root.child('users').child(auth.uid)
               .child('role').val() === 'admin'"</span>,
      <span class="k">".write"</span>: <span class="go">"root.child('users').child(auth.uid)
               .child('role').val() === 'admin'"</span>
    }

  }
}</pre>
      </div>

      <div class="perm-grid">
        <div class="perm-card">
          <div class="perm-node">/robux-purchases</div>
          <div class="perm-row"><span class="perm-key">READ</span>  <span class="perm-val" style="color:var(--acc)">Todos autenticados</span></div>
          <div class="perm-row"><span class="perm-key">WRITE</span> <span class="perm-val" style="color:var(--gold)">Apenas admin</span></div>
        </div>
        <div class="perm-card">
          <div class="perm-node">/admin-data</div>
          <div class="perm-row"><span class="perm-key">READ</span>  <span class="perm-val" style="color:var(--gold)">Apenas admin</span></div>
          <div class="perm-row"><span class="perm-key">WRITE</span> <span class="perm-val" style="color:var(--gold)">Apenas admin</span></div>
        </div>
        <div class="perm-card">
          <div class="perm-node">/users / {uid}</div>
          <div class="perm-row"><span class="perm-key">READ</span>  <span class="perm-val" style="color:var(--green)">Próprio usuário</span></div>
          <div class="perm-row"><span class="perm-key">WRITE</span> <span class="perm-val" style="color:var(--green)">Próprio usuário</span></div>
        </div>
      </div>
    </div>

    <div class="tab-panel" id="tab-struct">
      <div class="code-card">
        <div class="code-header">
          <span class="code-header-title">ESTRUTURA DO BANCO DE DADOS</span>
          <span class="code-header-tag">JSON TREE</span>
        </div>
        <pre class="code-body">{
  <span class="k">"robux-purchases"</span>: {
    <span class="cm">"auto-firebase-key"</span>: {
      <span class="k">"item"</span>:   <span class="v">"400 Robux"</span>,
      <span class="k">"valor"</span>:  <span class="v">"R$ 14,90"</span>,
      <span class="k">"data"</span>:   <span class="v">"10/04/2025"</span>,
      <span class="k">"status"</span>: <span class="v">"Concluído"</span>
    },
    <span class="cm">"..."</span>
  },

  <span class="k">"users"</span>: {
    <span class="cm">"uid-do-firebase-auth"</span>: {
      <span class="k">"role"</span>:     <span class="v">"admin"</span> | <span style="color:#00C8FFCC">"user"</span>,
      <span class="k">"username"</span>: <span class="v">"admin"</span> | <span style="color:#00C8FFCC">"usuario"</span>
    }
  },

  <span class="k">"admin-data"</span>: {
    <span class="cm">"(dados exclusivos do admin)"</span>
  }
}</pre>
      </div>

      <div class="node-grid">
        <div class="node-card">
          <div class="node-icon">📦</div>
          <div class="node-path" style="color:var(--acc)">/robux-purchases</div>
          <div class="node-desc">Registros de compra de Robux. Qualquer usuário autenticado pode ler; somente admin pode escrever.</div>
        </div>
        <div class="node-card">
          <div class="node-icon">👤</div>
          <div class="node-path" style="color:var(--green)">/users</div>
          <div class="node-desc">Perfis com o campo <code style="color:var(--acc)">role</code>. Cada usuário lê e escreve apenas no próprio nó via UID.</div>
        </div>
        <div class="node-card">
          <div class="node-icon">🔐</div>
          <div class="node-path" style="color:var(--gold)">/admin-data</div>
          <div class="node-desc">Nó restrito. Somente admin tem permissão de leitura e escrita. Usuários comuns são bloqueados.</div>
        </div>
      </div>
    </div>

  </div>
</div>

<script>

  const API_KEY = "AIzaSyAByI-S0L1iZftWMIcrq4ZHzztns8G9-gU";
  const DB_URL  = "https://bando-de-dados-bd22f-default-rtdb.asia-southeast1.firebasedatabase.app";
  const AUTH    = "https://identitytoolkit.googleapis.com/v1/accounts";

  const ACCOUNTS = {
    admin:   { email: "admin@robux.app",   role: "admin" },
    usuario: { email: "usuario@robux.app", role: "user"  },
  };

  const PACKAGES = [
    { item: "400 Robux",   valor: "R$ 14,90"  },
    { item: "800 Robux",   valor: "R$ 27,90"  },
    { item: "1.700 Robux", valor: "R$ 54,90"  },
    { item: "4.500 Robux", valor: "R$ 134,90" },
  ];

  const SEED = [
    { item: "400 Robux",   valor: "R$ 14,90",  data: "10/04/2025", status: "Concluído" },
    { item: "800 Robux",   valor: "R$ 27,90",  data: "12/04/2025", status: "Concluído" },
    { item: "1.700 Robux", valor: "R$ 54,90",  data: "15/04/2025", status: "Concluído" },
    { item: "4.500 Robux", valor: "R$ 134,90", data: "18/04/2025", status: "Pendente"  },
  ];

  let currentUser = null; 

  const fb = {
    auth: async (method, body) => {
      const r = await fetch(`${AUTH}:${method}?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, returnSecureToken: true }),
      });
      const d = await r.json();
      if (d.error) throw new Error(d.error.message);
      return d;
    },
    get:  async (p, t) => (await fetch(`${DB_URL}/${p}.json?auth=${t}`)).json(),
    set:  async (p, v, t) => fetch(`${DB_URL}/${p}.json?auth=${t}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v),
    }),
    push: async (p, v, t) => (await fetch(`${DB_URL}/${p}.json?auth=${t}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v),
    })).json(),
    del: async (p, t) => fetch(`${DB_URL}/${p}.json?auth=${t}`, { method: "DELETE" }),
  };

  document.getElementById("f-user").addEventListener("keydown", e => e.key === "Enter" && doLogin());
  document.getElementById("f-pass").addEventListener("keydown", e => e.key === "Enter" && doLogin());

  async function doLogin() {
    const uname = document.getElementById("f-user").value.trim().toLowerCase();
    const pass  = document.getElementById("f-pass").value;
    const errEl = document.getElementById("login-error");
    const btnEl = document.getElementById("btn-login");

    const acct = ACCOUNTS[uname];
    if (!acct) return showLoginErr("Usuário inválido.");
    if (!pass)  return showLoginErr("Digite a senha.");

    errEl.style.display = "none";
    btnEl.disabled = true;
    btnEl.innerHTML = '<span class="spinner"></span> ENTRANDO...';

    try {
      let d;
      try {
        d = await fb.auth("signInWithPassword", { email: acct.email, password: pass });
      } catch (e) {
        if (e.message.includes("EMAIL_NOT_FOUND") || e.message.includes("INVALID_LOGIN_CREDENTIALS")) {
          try {
            d = await fb.auth("signUp", { email: acct.email, password: pass });
          } catch (e2) {
            throw new Error(e2.message.includes("EMAIL_EXISTS") ? "Senha incorreta." : e2.message);
          }
        } else {
          throw new Error(e.message.includes("INVALID_PASSWORD") ? "Senha incorreta." : e.message);
        }
      }

      await fb.set(`users/${d.localId}`, { role: acct.role, username: uname }, d.idToken);

      if (acct.role === "admin") {
        const ex = await fb.get("robux-purchases", d.idToken);
        if (!ex) for (const p of SEED) await fb.push("robux-purchases", p, d.idToken);
      }

      currentUser = { uid: d.localId, role: acct.role, username: uname, tok: d.idToken };
      setupDashboard();
      await loadRows();
      showPage("dash");
    } catch (e) {
      showLoginErr(e.message);
    }

    btnEl.disabled = false;
    btnEl.innerHTML = "ENTRAR";
  }

  function showLoginErr(msg) {
    const el = document.getElementById("login-error");
    el.textContent = msg;
    el.style.display = "block";
  }

  function setupDashboard() {
    const isAdmin = currentUser.role === "admin";

    const av = document.getElementById("dash-avatar");
    av.textContent = isAdmin ? "👑" : "👤";
    av.style.background = isAdmin ? "#FFB30018" : "#00C8FF18";
    av.style.border = `2px solid ${isAdmin ? "#FFB300" : "#00C8FF"}`;

    document.getElementById("dash-uname").textContent  = currentUser.username;
    document.getElementById("dash-uname").style.color  = isAdmin ? "#FFB300" : "#00C8FF";
    document.getElementById("dash-urole").textContent  = isAdmin ? "Administrador" : "Usuário";

    const banner = document.getElementById("perm-banner");
    banner.style.background    = isAdmin ? "#FFB30010" : "#00C8FF0A";
    banner.style.borderBottomColor = isAdmin ? "#FFB30028" : "#00C8FF28";

    document.getElementById("perm-label").textContent = isAdmin ? "🔓 ADMIN" : "🔒 LEITURA";
    document.getElementById("perm-label").style.color = isAdmin ? "#FFB300" : "#00C8FF";
    document.getElementById("perm-desc").textContent  = isAdmin
      ? "Você pode visualizar, adicionar e remover registros do banco."
      : "Você tem acesso somente leitura. Apenas o admin pode modificar dados.";

    document.getElementById("admin-add-section").style.display = isAdmin ? "block" : "none";
    document.getElementById("user-info-box").style.display     = isAdmin ? "none"  : "flex";
  }

  async function loadRows() {
    const wrap = document.getElementById("table-body-wrap");
    wrap.innerHTML = '<div class="table-empty"><span class="spinner spinner-light"></span> Carregando...</div>';

    try {
      const d = await fb.get("robux-purchases", currentUser.tok);
      const rows = d && typeof d === "object"
        ? Object.entries(d).map(([k, v]) => ({ id: k, ...v }))
        : [];

      document.getElementById("row-count").textContent =
        `${rows.length} registro${rows.length !== 1 ? "s" : ""}`;

      if (rows.length === 0) {
        wrap.innerHTML = `<div class="table-empty">
          ${currentUser.role === "admin" ? "Nenhum registro. Clique em '+ Adicionar Compra'." : "Nenhum registro encontrado."}
        </div>`;
        return;
      }

      const isAdmin = currentUser.role === "admin";
      const adminTh = isAdmin ? "<th>Ação</th>" : "";

      let html = `<div style="overflow-x:auto"><table>
        <thead><tr>
          <th>Pacote</th><th>Valor</th><th>Data</th><th>Status</th>${adminTh}
        </tr></thead><tbody>`;

      rows.forEach(r => {
        const badge = r.status === "Concluído"
          ? `<span class="status-badge status-done">Concluído</span>`
          : `<span class="status-badge status-pending">Pendente</span>`;
        const delBtn = isAdmin
          ? `<td><button class="btn-del" onclick="delRow('${r.id}', this)">✕ Remover</button></td>`
          : "";
        html += `<tr>
          <td><div class="pkg-cell">
            <div class="pkg-icon">◎</div>
            <span class="pkg-name">${r.item}</span>
          </div></td>
          <td><span class="td-valor">${r.valor}</span></td>
          <td><span class="td-data">${r.data}</span></td>
          <td>${badge}</td>
          ${delBtn}
        </tr>`;
      });

      html += "</tbody></table></div>";
      wrap.innerHTML = html;
    } catch (e) {
      wrap.innerHTML = `<div class="table-empty" style="color:var(--red)">Erro ao carregar dados.</div>`;
    }
  }

  async function addRow() {
    if (currentUser?.role !== "admin") return;
    const btn = document.getElementById("btn-save");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Salvando';

    const pkgIdx = parseInt(document.getElementById("sel-pkg").value);
    const status = document.getElementById("sel-status").value;
    const pkg    = PACKAGES[pkgIdx];
    const today  = new Date().toLocaleDateString("pt-BR");

    try {
      await fb.push("robux-purchases", { ...pkg, data: today, status }, currentUser.tok);
      await loadRows();
      toggleAddForm(false);
    } catch (_) {}

    btn.disabled = false;
    btn.innerHTML = "Salvar";
  }

  async function delRow(id, btnEl) {
    if (currentUser?.role !== "admin") return;
    btnEl.disabled = true;
    btnEl.innerHTML = '<span class="spinner"></span>';
    try {
      await fb.del(`robux-purchases/${id}`, currentUser.tok);
      await loadRows();
    } catch (_) {
      btnEl.disabled = false;
      btnEl.innerHTML = "✕ Remover";
    }
  }

  function toggleAddForm(open) {
    document.getElementById("add-form").classList.toggle("open", open);
    document.getElementById("btn-show-add").style.display = open ? "none" : "inline-flex";
  }

  function doLogout() {
    currentUser = null;
    document.getElementById("f-user").value = "";
    document.getElementById("f-pass").value = "";
    document.getElementById("login-error").style.display = "none";
    toggleAddForm(false);
    switchTab("data");
    showPage("login");
  }

  function switchTab(id) {
    document.querySelectorAll(".tab-btn").forEach((b, i) => {
      b.classList.toggle("active", ["data","rules","struct"][i] === id);
    });
    document.querySelectorAll(".tab-panel").forEach(p => {
      p.classList.toggle("active", p.id === "tab-" + id);
    });
  }

  function showPage(name) {
    document.getElementById("page-login").style.display = name === "login" ? "flex" : "none";
    document.getElementById("page-dash").style.display  = name === "dash"  ? "block" : "none";
  }
</script>
</body>
</html>
