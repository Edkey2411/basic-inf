const http = require("http");
const fs   = require("fs");
const path = require("path");

const PORT = 8080;

// ── HTML pages defined inline ──────────────────────────────────────────────

const PAGES = {

  "index.html": `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Accueil</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;min-height:100vh;display:flex;flex-direction:column}
    nav{background:#1e293b;padding:1rem 2rem;display:flex;gap:2rem;border-bottom:1px solid #334155}
    nav a{color:#94a3b8;text-decoration:none;font-weight:500;transition:color .2s}
    nav a:hover,nav a.active{color:#38bdf8}
    main{flex:1;display:flex;align-items:center;justify-content:center;padding:4rem 2rem}
    .hero{text-align:center;max-width:600px}
    .badge{display:inline-block;background:#0ea5e9;color:#fff;font-size:.75rem;font-weight:700;padding:.25rem .75rem;border-radius:999px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:1.5rem}
    h1{font-size:3rem;font-weight:800;line-height:1.1;margin-bottom:1rem}
    h1 span{color:#38bdf8}
    p{color:#94a3b8;font-size:1.1rem;line-height:1.7;margin-bottom:2rem}
    code{background:#1e293b;padding:.1rem .4rem;border-radius:4px;color:#38bdf8}
    .btn{display:inline-block;background:#0ea5e9;color:#fff;padding:.75rem 1.75rem;border-radius:8px;text-decoration:none;font-weight:600;transition:background .2s}
    .btn:hover{background:#0284c7}
    footer{text-align:center;padding:1.5rem;color:#475569;font-size:.85rem;border-top:1px solid #1e293b}
  </style>
</head>
<body>
  <nav>
    <a href="/" class="active">🏠 Accueil</a>
    <a href="/about">À Propos</a>
    <a href="/contact-me">Contact</a>
  </nav>
  <main>
    <div class="hero">
      <span class="badge">Node.js Server</span>
      <h1>Bienvenue sur la <span>page d'accueil</span></h1>
      <p>Page principale servie sur la route <code>/</code> par notre serveur Node.js natif — aucun framework.</p>
      <a href="/about" class="btn">Découvrir →</a>
    </div>
  </main>
  <footer>Serveur Node.js — localhost:8080</footer>
</body>
</html>`,

  "about.html": `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>À Propos</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;min-height:100vh;display:flex;flex-direction:column}
    nav{background:#1e293b;padding:1rem 2rem;display:flex;gap:2rem;border-bottom:1px solid #334155}
    nav a{color:#94a3b8;text-decoration:none;font-weight:500;transition:color .2s}
    nav a:hover,nav a.active{color:#a78bfa}
    main{flex:1;display:flex;align-items:center;justify-content:center;padding:4rem 2rem}
    .card{background:#1e293b;border:1px solid #334155;border-radius:16px;padding:3rem;max-width:600px;width:100%}
    .icon{font-size:3rem;margin-bottom:1.25rem}
    h1{font-size:2.25rem;font-weight:800;margin-bottom:1rem}
    h1 span{color:#a78bfa}
    p{color:#94a3b8;line-height:1.7;margin-bottom:1rem}
    code{background:#0f172a;padding:.15rem .45rem;border-radius:4px;color:#a78bfa;font-size:.9em}
    .route{display:inline-flex;align-items:center;gap:.5rem;background:#0f172a;border:1px solid #334155;padding:.5rem 1rem;border-radius:8px;font-family:monospace;font-size:.9rem;color:#a78bfa;margin-top:.5rem}
    footer{text-align:center;padding:1.5rem;color:#475569;font-size:.85rem;border-top:1px solid #1e293b}
  </style>
</head>
<body>
  <nav>
    <a href="/">🏠 Accueil</a>
    <a href="/about" class="active">À Propos</a>
    <a href="/contact-me">Contact</a>
  </nav>
  <main>
    <div class="card">
      <div class="icon">👋</div>
      <h1>À <span>Propos</span></h1>
      <p>Cette page est servie lorsqu'un utilisateur visite la route <code>/about</code>.</p>
      <p>Le serveur lit le contenu HTML depuis la constante <code>PAGES</code> en mémoire et l'envoie avec le statut <code>200 OK</code> et le type MIME <code>text/html</code>.</p>
      <div class="route">📍 GET /about → about.html</div>
    </div>
  </main>
  <footer>Serveur Node.js — localhost:8080</footer>
</body>
</html>`,

  "contact-me.html": `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Contactez-moi</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;min-height:100vh;display:flex;flex-direction:column}
    nav{background:#1e293b;padding:1rem 2rem;display:flex;gap:2rem;border-bottom:1px solid #334155}
    nav a{color:#94a3b8;text-decoration:none;font-weight:500;transition:color .2s}
    nav a:hover,nav a.active{color:#34d399}
    main{flex:1;display:flex;align-items:center;justify-content:center;padding:4rem 2rem}
    .card{background:#1e293b;border:1px solid #334155;border-radius:16px;padding:3rem;max-width:500px;width:100%}
    .icon{font-size:3rem;margin-bottom:1.25rem}
    h1{font-size:2.25rem;font-weight:800;margin-bottom:.5rem}
    h1 span{color:#34d399}
    .sub{color:#64748b;margin-bottom:2rem;font-size:.88rem}
    label{display:block;font-size:.78rem;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#64748b;margin-bottom:.4rem}
    input,textarea{width:100%;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:.65rem .9rem;color:#e2e8f0;font-family:inherit;font-size:.95rem;margin-bottom:1.1rem;transition:border-color .2s}
    input:focus,textarea:focus{outline:none;border-color:#34d399}
    textarea{min-height:100px;resize:vertical}
    button{width:100%;background:#10b981;color:#fff;border:none;border-radius:8px;padding:.75rem;font-weight:700;font-size:1rem;cursor:pointer;transition:background .2s}
    button:hover{background:#059669}
    .route{font-family:monospace;font-size:.8rem;color:#34d399;background:#0f172a;border:1px solid #334155;padding:.4rem .8rem;border-radius:6px;display:inline-block;margin-top:1.25rem}
    footer{text-align:center;padding:1.5rem;color:#475569;font-size:.85rem;border-top:1px solid #1e293b}
  </style>
</head>
<body>
  <nav>
    <a href="/">🏠 Accueil</a>
    <a href="/about">À Propos</a>
    <a href="/contact-me" class="active">Contact</a>
  </nav>
  <main>
    <div class="card">
      <div class="icon">✉️</div>
      <h1>Contactez-<span>moi</span></h1>
      <p class="sub">Route : GET /contact-me → contact-me.html</p>
      <label>Nom</label>
      <input type="text" placeholder="Jean Dupont"/>
      <label>Email</label>
      <input type="email" placeholder="jean@exemple.com"/>
      <label>Message</label>
      <textarea placeholder="Votre message…"></textarea>
      <button onclick="alert('Formulaire statique — pas de backend ici !')">Envoyer →</button>
      <div class="route">📍 GET /contact-me → contact-me.html</div>
    </div>
  </main>
  <footer>Serveur Node.js — localhost:8080</footer>
</body>
</html>`,

  "404.html": `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>404 — Page introuvable</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;min-height:100vh;display:flex;flex-direction:column}
    nav{background:#1e293b;padding:1rem 2rem;display:flex;gap:2rem;border-bottom:1px solid #334155}
    nav a{color:#94a3b8;text-decoration:none;font-weight:500;transition:color .2s}
    nav a:hover{color:#f87171}
    main{flex:1;display:flex;align-items:center;justify-content:center;padding:4rem 2rem}
    .hero{text-align:center;max-width:500px}
    .big{font-size:8rem;font-weight:900;line-height:1;margin-bottom:1rem;color:#1e293b;position:relative}
    .big::after{content:'404';position:absolute;inset:0;-webkit-text-stroke:2px #ef4444;-webkit-text-fill-color:transparent}
    h2{font-size:1.5rem;font-weight:700;margin-bottom:.75rem}
    p{color:#64748b;line-height:1.7;margin-bottom:2rem}
    .links{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}
    .btn{display:inline-block;padding:.65rem 1.4rem;border-radius:8px;text-decoration:none;font-weight:600;font-size:.9rem;transition:all .2s}
    .btn-primary{background:#ef4444;color:#fff}
    .btn-primary:hover{background:#dc2626}
    .btn-ghost{border:1px solid #334155;color:#94a3b8}
    .btn-ghost:hover{border-color:#ef4444;color:#f87171}
    footer{text-align:center;padding:1.5rem;color:#475569;font-size:.85rem;border-top:1px solid #1e293b}
  </style>
</head>
<body>
  <nav>
    <a href="/">🏠 Accueil</a>
    <a href="/about">À Propos</a>
    <a href="/contact-me">Contact</a>
  </nav>
  <main>
    <div class="hero">
      <div class="big">404</div>
      <h2>Page introuvable</h2>
      <p>La page que vous cherchez n'existe pas. Le serveur a répondu avec le statut <strong>404</strong>.</p>
      <div class="links">
        <a href="/" class="btn btn-primary">← Retour à l'accueil</a>
        <a href="/contact-me" class="btn btn-ghost">Signaler un problème</a>
      </div>
    </div>
  </main>
  <footer>Serveur Node.js — localhost:8080</footer>
</body>
</html>`,

};

// ── Routing table ───────────────────────────────────────────────────────────

const ROUTES = {
  "/":           "index.html",
  "/about":      "about.html",
  "/contact-me": "contact-me.html",
};

// ── Server ──────────────────────────────────────────────────────────────────

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0]; // strip query strings
  console.log(`[${new Date().toISOString()}] ${req.method} ${url}`);

  const file       = ROUTES[url];
  const statusCode = file ? 200 : 404;
  const html       = PAGES[file] ?? PAGES["404.html"];

  res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`\n🚀  Serveur démarré  →  http://localhost:${PORT}`);
  console.log("──────────────────────────────────────────────");
  console.log(`  GET /             →  index.html      (200)`);
  console.log(`  GET /about        →  about.html      (200)`);
  console.log(`  GET /contact-me   →  contact-me.html (200)`);
  console.log(`  GET *             →  404.html         (404)`);
  console.log("──────────────────────────────────────────────\n");
});
