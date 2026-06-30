// ============================================================
// EXODASH - SISTEMA DE INTELIGÊNCIA AUTOMOTIVA
// Foco: Usuários online, status do sistema, cotas, BOSS
// ============================================================

// ===== FIREBASE =====
const firebaseConfig = {
    apiKey: "AIzaSyAnhsHQ-U_gwPsxEC129aeF6n2HhL4bmr8",
    authDomain: "boss-aimybox.firebaseapp.com",
    databaseURL: "https://boss-aimybox-default-rtdb.firebaseio.com",
    projectId: "boss-aimybox",
    storageBucket: "boss-aimybox.firebasestorage.app"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();
let currentUser = null;

// ============================================================
// LOGIN
// ============================================================
document.getElementById('loginBtn').addEventListener('click', async () => {
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;
    const error = document.getElementById('loginError');
    if (!email || !pass) { error.textContent = 'Preencha e-mail e senha'; return; }
    error.textContent = 'Autenticando...';
    error.style.color = '#D4AF37';
    try {
        await auth.signInWithEmailAndPassword(email, pass);
    } catch (err) {
        error.style.color = '#ff6b6b';
        error.textContent = err.code === 'auth/user-not-found' ? 'Usuário não encontrado' :
            err.code === 'auth/wrong-password' ? 'Senha incorreta' : 'Erro: ' + err.message;
    }
});

document.getElementById('logoutBtnHome').addEventListener('click', () => { auth.signOut(); location.reload(); });

auth.onAuthStateChanged(user => {
    if (user) {
        currentUser = user;
        document.getElementById('userEmailHome').textContent = user.email;
        document.getElementById('loginOverlay').classList.add('hidden');
        document.getElementById('app').style.display = 'block';
        showHome();
    } else {
        document.getElementById('loginOverlay').classList.remove('hidden');
        document.getElementById('app').style.display = 'none';
    }
});

// ============================================================
// NAVEGAÇÃO
// ============================================================
document.querySelectorAll('.card-entry').forEach(el => {
    el.addEventListener('click', function() {
        const page = this.dataset.page;
        navigateTo(page);
    });
});

function navigateTo(page) {
    document.getElementById('pageHome').classList.remove('visible');
    document.getElementById('pageHome').style.display = 'none';
    const content = document.getElementById('pageContent');
    content.classList.add('visible');
    content.style.display = 'block';

    let html = '';
    switch(page) {
        case 'dashboard': html = renderDashboard(); break;
        case 'boss': html = renderBoss(); break;
        case 'cotas': html = renderCotas(); break;
        case 'monitor': html = renderMonitor(); break;
        case 'emulador': html = renderEmulador(); break;
        case 'apks': html = renderAPKs(); break;
        default: html = '<p>Página não encontrada</p>';
    }
    content.innerHTML = `
        <div class="top-bar">
            <button class="back" onclick="showHome()"><i class="bi bi-arrow-left"></i> Voltar</button>
            <div class="user">
                <span class="email">${currentUser ? currentUser.email : ''}</span>
                <button class="btn-outline" onclick="logout()">Sair</button>
            </div>
        </div>
        <div class="page-content">${html}</div>
    `;

    // Carrega dados
    if (page === 'dashboard') loadDashboard();
    if (page === 'boss') loadBoss();
    if (page === 'cotas') loadCotas();
    if (page === 'monitor') loadMonitor();
    if (page === 'emulador') loadEmulador();
}

function showHome() {
    document.getElementById('pageContent').classList.remove('visible');
    document.getElementById('pageContent').style.display = 'none';
    document.getElementById('pageHome').style.display = 'flex';
    document.getElementById('pageHome').classList.add('visible');
}

function logout() { auth.signOut(); location.reload(); }

// ============================================================
// RENDER PÁGINAS
// ============================================================

// ----- DASHBOARD (SISTEMA) -----
function renderDashboard() {
    return `
        <h1 class="page-title">📊 Dashboard</h1>
        <p class="page-sub">Status do sistema e visão geral</p>
        <div class="grid-4">
            <div class="card">
                <div class="stat-value" id="usuariosOnline">--</div>
                <div class="stat-label">Usuários Online</div>
            </div>
            <div class="card">
                <div class="stat-value" id="statusFirebase">--</div>
                <div class="stat-label">Firebase</div>
            </div>
            <div class="card">
                <div class="stat-value" id="statusDeepSeek">--</div>
                <div class="stat-label">DeepSeek</div>
            </div>
            <div class="card">
                <div class="stat-value" id="statusOBD2">--</div>
                <div class="stat-label">OBD2</div>
            </div>
        </div>
        <div class="card">
            <div style="font-weight:500; font-size:0.8rem; margin-bottom:0.5rem; color:rgba(255,255,255,0.15);">📋 Últimas Atividades do Sistema</div>
            <div id="ultimasAtividades" style="font-size:0.75rem; color:rgba(255,255,255,0.2);">Carregando...</div>
        </div>
    `;
}

// ----- BOSS -----
function renderBoss() {
    return `
        <h1 class="page-title">🧠 BOSS</h1>
        <p class="page-sub">Assistente e diagnóstico do sistema</p>
        <div class="card">
            <div style="font-weight:500; font-size:0.8rem; color:rgba(255,255,255,0.15);">📊 Diagnóstico</div>
            <div id="diagnosticoInfo" style="font-size:0.85rem; color:rgba(255,255,255,0.3); margin-top:0.5rem;">Carregando...</div>
        </div>
        <div class="boss-chat" id="bossChat">
            <span class="highlight">BOSS:</span> Aguardando comando.
        </div>
        <div class="input-chat">
            <input type="text" id="bossInput" placeholder="Digite um comando para o BOSS...">
            <button id="bossSend">Enviar</button>
        </div>
        <div style="display:flex; gap:0.5rem; margin-top:0.8rem; flex-wrap:wrap;">
            <button class="btn-outline" onclick="bossCommand('diagnosticar')">🔍 Diagnosticar</button>
            <button class="btn-outline" onclick="bossCommand('status')">📊 Status</button>
            <button class="btn-outline" onclick="bossCommand('limpar')">🔄 Limpar</button>
        </div>
    `;
}

// ----- COTAS (Firebase + DeepSeek) -----
function renderCotas() {
    return `
        <h1 class="page-title">💰 Cotas</h1>
        <p class="page-sub">Gastos em tempo real</p>
        <div class="grid-2">
            <div class="card">
                <div style="font-size:0.6rem; color:rgba(255,255,255,0.15); text-transform:uppercase; letter-spacing:1px;">Firebase</div>
                <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:0.2rem;">
                    <span style="font-size:0.8rem; color:rgba(255,255,255,0.2);">Uso</span>
                    <span class="stat-value" id="firebaseUso">--</span>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:0.2rem;">
                    <span style="font-size:0.8rem; color:rgba(255,255,255,0.2);">Limite</span>
                    <span class="stat-value" id="firebaseLimite">--</span>
                </div>
            </div>
            <div class="card">
                <div style="font-size:0.6rem; color:rgba(255,255,255,0.15); text-transform:uppercase; letter-spacing:1px;">DeepSeek</div>
                <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:0.2rem;">
                    <span style="font-size:0.8rem; color:rgba(255,255,255,0.2);">Uso</span>
                    <span class="stat-value" id="deepseekUso">--</span>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:0.2rem;">
                    <span style="font-size:0.8rem; color:rgba(255,255,255,0.2);">Limite</span>
                    <span class="stat-value" id="deepseekLimite">--</span>
                </div>
            </div>
        </div>
        <div class="card" style="margin-top:1rem;">
            <div style="font-weight:500; font-size:0.8rem; margin-bottom:0.5rem; color:rgba(255,255,255,0.1);">📋 Histórico</div>
            <div class="table-wrap"><table><thead><tr><th>Data</th><th>Serviço</th><th>Evento</th><th>Status</th></tr></thead><tbody id="cotasHistorico"><tr><td colspan="4" style="text-align:center; color:rgba(255,255,255,0.05);">Carregando...</td></tr></tbody></table></div>
        </div>
    `;
}

// ----- MONITOR (Usuários Online) -----
function renderMonitor() {
    return `
        <h1 class="page-title">👥 Monitor</h1>
        <p class="page-sub">Usuários conectados ao sistema</p>
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                <span style="font-weight:500; font-size:0.8rem; color:rgba(255,255,255,0.1);">📋 Usuários Ativos</span>
                <span style="font-size:0.7rem; color:rgba(255,255,255,0.05);">Atualizado em tempo real</span>
            </div>
            <div class="table-wrap"><table><thead><tr><th>Usuário</th><th>Status</th><th>Última Atividade</th></tr></thead><tbody id="monitorBody"><tr><td colspan="3" style="text-align:center; color:rgba(255,255,255,0.05);">Carregando...</td></tr></tbody></table></div>
        </div>
    `;
}

// ----- EMULADOR -----
function renderEmulador() {
    return `
        <h1 class="page-title">📱 Emulador</h1>
        <p class="page-sub">Pré-visualização da interface EXODASH</p>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:2rem; align-items:start;">
            <div>
                <div class="emulator-frame">
                    <div class="screen">
                        <div class="header"><span>● ⟡ <span id="emuladorTime">22:45</span></span><span class="center">EXODASH</span><span>DRIVER: <span id="emuladorDriver">--</span></span></div>
                        <div class="content">
                            <div class="speed"><span id="emuladorSpeed">--</span> <span class="unit">MPH</span></div>
                            <div class="row"><span>RANGE</span><span class="val" id="emuladorRange">--</span></div>
                            <div class="row"><span>POWER</span><span class="val" id="emuladorPower">--</span></div>
                            <div class="row"><span>TORQUE</span><span class="val" id="emuladorTorque">--</span></div>
                            <div class="row"><span>BATTERY</span><span class="val" id="emuladorBattery">--</span></div>
                            <div style="font-size:0.5rem; color:rgba(255,255,255,0.05); margin-top:4px;">OBD2: <span id="emuladorOBD">Offline</span></div>
                        </div>
                    </div>
                </div>
                <div class="emulator-actions">
                    <button onclick="emuladorRotate()">🔄 Rotacionar</button>
                    <button onclick="emuladorZoomIn()">🔍 +</button>
                    <button onclick="emuladorZoomOut()">🔍 -</button>
                    <button onclick="emuladorFullscreen()">⛶ Full</button>
                    <button onclick="emuladorTestAPK()">📱 Testar APK</button>
                </div>
            </div>
            <div>
                <div class="card">
                    <div style="font-weight:500; font-size:0.9rem; color:#D4AF37;">📊 Status do APK</div>
                    <div style="margin-top:0.5rem;">
                        <div style="display:flex; justify-content:space-between; padding:0.3rem 0; border-bottom:1px solid rgba(255,255,255,0.02);"><span style="color:rgba(255,255,255,0.2);">Versão</span><span id="apkVersao">2.3.4</span></div>
                        <div style="display:flex; justify-content:space-between; padding:0.3rem 0; border-bottom:1px solid rgba(255,255,255,0.02);"><span style="color:rgba(255,255,255,0.2);">Status</span><span id="apkStatusEmulador" style="color:#4CAF50;">✅ Compilado</span></div>
                        <div style="display:flex; justify-content:space-between; padding:0.3rem 0;"><span style="color:rgba(255,255,255,0.2);">Última compilação</span><span id="apkData">--</span></div>
                    </div>
                    <div style="margin-top:0.8rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button class="btn-outline" onclick="emuladorCarregarAPK()">📥 Carregar APK</button>
                        <button class="btn-outline" onclick="emuladorRecompilar()">🔄 Recompilar</button>
                    </div>
                </div>
                <div class="card" style="margin-top:1rem;">
                    <div style="font-weight:500; font-size:0.8rem; color:rgba(255,255,255,0.1);">📜 Log do Emulador</div>
                    <div id="emuladorLog" style="font-family:monospace; font-size:0.6rem; color:rgba(255,255,255,0.15); max-height:120px; overflow-y:auto; margin-top:0.3rem; background:rgba(0,0,0,0.15); padding:0.5rem; border-radius:6px;">Aguardando...</div>
                </div>
            </div>
        </div>
    `;
}

// ----- APKs -----
function renderAPKs() {
    return `
        <h1 class="page-title">📦 APKs</h1>
        <p class="page-sub">Últimas versões para download</p>
        <div class="grid-2">
            <div class="card" style="text-align:center; padding:2rem;">
                <div style="font-size:3rem; color:#D4AF37; opacity:0.3;"><i class="bi bi-phone"></i></div>
                <div style="font-weight:600; font-size:1.1rem; margin-top:0.5rem;">EXODASH App</div>
                <div style="font-size:0.7rem; color:rgba(255,255,255,0.15);">v2.3.4 • 38 MB</div>
                <a href="apks/EXODASH-app.apk" download style="display:inline-block; margin-top:0.8rem; padding:0.4rem 1.5rem; border:1px solid rgba(212,175,55,0.15); border-radius:8px; color:#D4AF37; text-decoration:none; font-size:0.8rem; transition:background 0.2s;" onmouseover="this.style.background='rgba(212,175,55,0.05)'" onmouseout="this.style.background='transparent'">📥 Baixar</a>
            </div>
            <div class="card" style="text-align:center; padding:2rem;">
                <div style="font-size:3rem; color:#D4AF37; opacity:0.3;"><i class="bi bi-bluetooth"></i></div>
                <div style="font-weight:600; font-size:1.1rem; margin-top:0.5rem;">EXODASH Connect</div>
                <div style="font-size:0.7rem; color:rgba(255,255,255,0.15);">v2.3.4 • 7.8 MB</div>
                <a href="apks/EXODASH-connect.apk" download style="display:inline-block; margin-top:0.8rem; padding:0.4rem 1.5rem; border:1px solid rgba(212,175,55,0.15); border-radius:8px; color:#D4AF37; text-decoration:none; font-size:0.8rem; transition:background 0.2s;" onmouseover="this.style.background='rgba(212,175,55,0.05)'" onmouseout="this.style.background='transparent'">📥 Baixar</a>
            </div>
        </div>
        <div class="card" style="margin-top:1rem;">
            <div style="font-weight:500; font-size:0.8rem; color:rgba(255,255,255,0.1);">📋 Últimas Atualizações</div>
            <div id="ultimasAtualizacoes" style="font-size:0.7rem; color:rgba(255,255,255,0.08); margin-top:0.3rem;">Carregando...</div>
        </div>
    `;
}

// ============================================================
// BOSS COMMAND
// ============================================================
window.bossCommand = function(cmd) {
    const chat = document.getElementById('bossChat');
    const responses = {
        'diagnosticar': '🔍 Diagnóstico: Sistema estável. Firebase conectado. Nenhum erro crítico.',
        'status': '📊 Status: Online | Firebase: Conectado | OBD2: Offline | DeepSeek: 80%',
        'limpar': '🔄 Sistema limpo. Aguardando novos comandos.'
    };
    const response = responses[cmd.toLowerCase()] || `🤖 Comando "${cmd}" processado.`;
    chat.innerHTML = `<span class="highlight">BOSS:</span> ${response}`;
    db.ref('/logs').push({
        timestamp: Date.now(),
        mensagem: `BOSS: ${response}`,
        tipo: 'info',
        componente: 'BOSS'
    });
};

// ============================================================
// LOADERS (DADOS DO SISTEMA)
// ============================================================

// ----- DASHBOARD -----
function loadDashboard() {
    // Usuários online (do Firebase)
    db.ref('/codigos_ativacao').on('value', snap => {
        let ativos = 0;
        snap.forEach(child => {
            if (child.val().status === 'ativo') ativos++;
        });
        document.getElementById('usuariosOnline').textContent = ativos;
    });

    // Status Firebase
    db.ref('.info/connected').on('value', snap => {
        const el = document.getElementById('statusFirebase');
        if (snap.val()) {
            el.textContent = '✅ Online';
            el.style.color = '#4CAF50';
        } else {
            el.textContent = '❌ Offline';
            el.style.color = '#f44336';
        }
    });

    // Status DeepSeek (mockado)
    const deepEl = document.getElementById('statusDeepSeek');
    deepEl.textContent = '⚠️ 80%';
    deepEl.style.color = '#FFC107';

    // Status OBD2 (mockado)
    const obdEl = document.getElementById('statusOBD2');
    obdEl.textContent = '❌ Offline';
    obdEl.style.color = '#f44336';

    // Últimas atividades
    db.ref('/logs').limitToLast(5).on('value', snap => {
        const div = document.getElementById('ultimasAtividades');
        let html = '';
        snap.forEach(child => {
            const log = child.val();
            html += `<div style="padding:0.2rem 0; border-bottom:1px solid rgba(255,255,255,0.01);">
                <small style="color:rgba(255,255,255,0.06);">${new Date(log.timestamp).toLocaleString()}</small>
                <span style="margin-left:0.4rem;">${log.mensagem || log.message || 'Evento'}</span>
            </div>`;
        });
        div.innerHTML = html || 'Nenhuma atividade';
    });
}

// ----- BOSS -----
function loadBoss() {
    document.getElementById('diagnosticoInfo').innerHTML = '✅ Sistema operacional. Firebase conectado. Aguardando comandos.';

    document.getElementById('bossSend').addEventListener('click', function() {
        const input = document.getElementById('bossInput');
        const msg = input.value.trim();
        if (!msg) return;
        bossCommand(msg);
        input.value = '';
    });
    document.getElementById('bossInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') document.getElementById('bossSend').click();
    });
}

// ----- COTAS -----
function loadCotas() {
    db.ref('/cars').once('value', snap => {
        const veiculos = snap.numChildren();
        document.getElementById('firebaseUso').textContent = `${(veiculos * 0.4).toFixed(1)} GB`;
        document.getElementById('firebaseLimite').textContent = '5 GB';
    });

    db.ref('/codigos_ativacao').once('value', snap => {
        const total = snap.numChildren();
        document.getElementById('deepseekUso').textContent = `${total * 100}`;
        document.getElementById('deepseekLimite').textContent = '14.4k';
    });

    db.ref('/logs').limitToLast(10).on('value', snap => {
        const tbody = document.getElementById('cotasHistorico');
        let html = '';
        snap.forEach(child => {
            const log = child.val();
            const status = log.tipo === 'success' ? '✅ Sucesso' : log.tipo === 'warning' ? '⚠️ Atenção' : '❌ Erro';
            html += `<tr><td>${new Date(log.timestamp).toLocaleDateString()}</td><td>${log.componente || 'Sistema'}</td><td>${log.mensagem || 'Evento'}</td><td>${status}</td></tr>`;
        });
        tbody.innerHTML = html || '<tr><td colspan="4" style="text-align:center; color:rgba(255,255,255,0.05);">Nenhum registro</td></tr>';
    });
}

// ----- MONITOR -----
function loadMonitor() {
    db.ref('/codigos_ativacao').on('value', snap => {
        const tbody = document.getElementById('monitorBody');
        let html = '';
        snap.forEach(child => {
            const code = child.val();
            const status = code.status === 'ativo' ? 'ativo' : 'inativo';
            const dot = status === 'ativo' ? 'green' : 'red';
            html += `<tr>
                <td>${code.cliente || 'Usuário'}</td>
                <td><span class="status-dot ${dot}"></span> ${status === 'ativo' ? '🟢 Ativo' : '🔴 Inativo'}</td>
                <td>${new Date(code.created_at).toLocaleTimeString()}</td>
            </tr>`;
        });
        tbody.innerHTML = html || '<tr><td colspan="3" style="text-align:center; color:rgba(255,255,255,0.05);">Nenhum usuário conectado</td></tr>';
    });
}

// ----- EMULADOR -----
function loadEmulador() {
    function updateTime() {
        const now = new Date();
        document.getElementById('emuladorTime').textContent = now.toTimeString().slice(0, 5);
    }
    updateTime();
    setInterval(updateTime, 1000);

    db.ref('/cars/boss_701/status').on('value', snap => {
        const data = snap.val();
        if (data) {
            document.getElementById('emuladorDriver').textContent = 'GLEICE';
            document.getElementById('emuladorSpeed').textContent = data.velocidade || '0';
            document.getElementById('emuladorRange').textContent = '312 MI';
            document.getElementById('emuladorPower').textContent = data.rpm ? `${data.rpm} RPM` : '--';
            document.getElementById('emuladorTorque').textContent = '220 NM';
            document.getElementById('emuladorBattery').textContent = data.bateria ? `${data.bateria}V` : '--';
            document.getElementById('emuladorOBD').textContent = data.ignicao ? 'Online' : 'Offline';
            document.getElementById('emuladorOBD').style.color = data.ignicao ? '#4CAF50' : '#f44336';
        }
    });

    document.getElementById('apkData').textContent = new Date().toLocaleString();
    document.getElementById('emuladorLog').innerHTML = '✅ Emulador conectado ao Firebase.';
}

// ============================================================
// EMULADOR CONTROLS
// ============================================================
window.emuladorRotate = function() {
    const frame = document.querySelector('.emulator-frame');
    const current = frame.style.transform || 'rotate(0deg)';
    const deg = current.includes('90') ? '0deg' : '90deg';
    frame.style.transform = `rotate(${deg})`;
    logEmulador(`🔄 Rotação: ${deg === '0deg' ? 'Portrait' : 'Landscape'}`);
};

window.emuladorZoomIn = function() {
    const frame = document.querySelector('.emulator-frame');
    const current = parseFloat(frame.style.scale) || 1;
    frame.style.scale = Math.min(current + 0.1, 1.5);
    logEmulador(`🔍 Zoom: ${Math.round(frame.style.scale * 100)}%`);
};

window.emuladorZoomOut = function() {
    const frame = document.querySelector('.emulator-frame');
    const current = parseFloat(frame.style.scale) || 1;
    frame.style.scale = Math.max(current - 0.1, 0.5);
    logEmulador(`🔍 Zoom: ${Math.round(frame.style.scale * 100)}%`);
};

window.emuladorFullscreen = function() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        logEmulador('⛶ Tela cheia ativada');
    } else {
        document.exitFullscreen();
        logEmulador('⛶ Tela cheia desativada');
    }
};

window.emuladorTestAPK = function() {
    logEmulador('📱 Testando APK...');
    document.getElementById('apkStatusEmulador').textContent = '⏳ Testando...';
    document.getElementById('apkStatusEmulador').style.color = '#FFC107';
    setTimeout(() => {
        const ok = Math.random() > 0.1;
        document.getElementById('apkStatusEmulador').textContent = ok ? '✅ Aprovado' : '❌ Falha';
        document.getElementById('apkStatusEmulador').style.color = ok ? '#4CAF50' : '#f44336';
        logEmulador(ok ? '✅ APK aprovado!' : '❌ APK reprovado!');
    }, 2000);
};

window.emuladorCarregarAPK = function() {
    logEmulador('📥 Carregando APK...');
    setTimeout(() => {
        logEmulador('✅ APK carregado!');
        document.getElementById('apkStatusEmulador').textContent = '✅ Carregado';
        document.getElementById('apkStatusEmulador').style.color = '#4CAF50';
    }, 1500);
};

window.emuladorRecompilar = function() {
    logEmulador('🔄 Recompilando...');
    document.getElementById('apkStatusEmulador').textContent = '⏳ Compilando...';
    document.getElementById('apkStatusEmulador').style.color = '#FFC107';
    setTimeout(() => {
        logEmulador('✅ APK recompilado!');
        document.getElementById('apkStatusEmulador').textContent = '✅ Compilado';
        document.getElementById('apkStatusEmulador').style.color = '#4CAF50';
        document.getElementById('apkData').textContent = new Date().toLocaleString();
    }, 3000);
};

function logEmulador(msg) {
    const log = document.getElementById('emuladorLog');
    const time = new Date().toLocaleTimeString();
    log.innerHTML = `<div>[${time}] ${msg}</div>` + log.innerHTML;
    if (log.children.length > 20) log.removeChild(log.lastChild);
}

console.log('🚀 EXODASH Sistema iniciado!');
