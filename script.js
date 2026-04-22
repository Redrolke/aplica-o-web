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

    /* admin section */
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