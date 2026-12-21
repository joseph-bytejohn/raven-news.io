<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; object-src 'none'; base-uri 'self';" />
  <title>The Garrison Chronicle — Official News &amp; Public Affairs</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&family=Newsreader:ital,wght@0,500;0,700;1,400&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #f6f5f0;
      --paper: #ffffff;
      --ink: #141413;
      --muted: #575651;
      --border: #d8d5cc;
      --border-dark: #141413;
      --accent: #8b1e1e;
      --tag-bg: #ebe8df;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: var(--bg);
      color: var(--ink);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }

    a { color: inherit; text-decoration: none; }
    a:hover { text-decoration: underline; }

    .container { max-width: 1140px; margin: 0 auto; padding: 0 20px; }

    .utility-bar {
      background: #141413;
      color: #e5e3dc;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.04em;
      padding: 7px 0;
      text-transform: uppercase;
    }

    .utility-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
    .status-dot { display: inline-block; width: 7px; height: 7px; background: #3fb950; border-radius: 50%; margin-right: 6px; }

    header.masthead { background: var(--paper); border-bottom: 3px double var(--border-dark); padding: 26px 0 18px; }
    .masthead-top { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; margin-bottom: 18px; }
    .edition-info { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted); }
    .brand-title { text-align: center; }

    .brand-title h1 {
      font-family: 'Newsreader', Georgia, serif;
      font-size: clamp(2rem, 4.5vw, 3.25rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      line-height: 1.05;
      text-transform: uppercase;
    }

    .brand-subtitle {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--muted);
      margin-top: 6px;
    }

    .masthead-actions { text-align: right; font-size: 13px; display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }

    .btn-outline, .btn-accent {
      display: inline-block;
      padding: 6px 12px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      cursor: pointer;
    }

    .btn-outline { border: 1px solid var(--border-dark); background: var(--paper); color: var(--ink); }
    .btn-outline:hover { background: var(--ink); color: var(--paper); text-decoration: none; }
    .btn-accent { border: 1px solid var(--accent); background: var(--accent); color: #fff; }
    .btn-accent:hover { opacity: 0.92; }

    nav.sections-nav {
      border-top: 1px solid var(--border);
      padding-top: 12px;
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 20px;
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    nav.sections-nav button {
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      font: inherit;
      text-transform: inherit;
      letter-spacing: inherit;
      color: var(--ink);
      padding-bottom: 2px;
      cursor: pointer;
    }

    nav.sections-nav button.active { border-bottom-color: var(--accent); color: var(--accent); }

    .wire-banner { background: var(--paper); border-bottom: 1px solid var(--border); padding: 10px 0; font-size: 13px; }
    .wire-inner { display: flex; align-items: center; gap: 12px; justify-content: space-between; flex-wrap: wrap; }
    .wire-left { display: flex; align-items: center; gap: 12px; }
    .wire-label { background: var(--accent); color: #fff; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; padding: 2px 7px; text-transform: uppercase; flex-shrink: 0; }
    .feed-badge { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--muted); text-transform: uppercase; }

    main { padding: 28px 0 60px; }
    .front-page-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 32px; align-items: start; }

    .lead-article, .story-card, .sidebar-box, .archive-list { background: var(--paper); border: 1px solid var(--border); }
    .lead-article { padding: 24px; }

    .kicker { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent); margin-bottom: 8px; display: block; }
    .lead-article h2 { font-family: 'Newsreader', Georgia, serif; font-size: clamp(1.75rem, 3vw, 2.35rem); line-height: 1.15; font-weight: 700; margin-bottom: 12px; }

    .byline { font-size: 12px; color: var(--muted); border-bottom: 1px solid var(--border); padding-bottom: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
    .article-photo { width: 100%; aspect-ratio: 16 / 9; background: #232724; margin-bottom: 8px; display: flex; align-items: center; justify-content: center; color: #a3a8a4; font-family: 'IBM Plex Mono', monospace; font-size: 12px; border: 1px solid var(--border); overflow: hidden; }
    .photo-caption { font-size: 12px; color: var(--muted); font-style: italic; margin-bottom: 18px; }
    .lead-article p { margin-bottom: 14px; font-size: 15.5px; color: #222220; }

    .read-more { font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--accent); display: inline-block; margin-top: 4px; background: none; border: none; cursor: pointer; text-align: left; }

    .secondary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 24px; }
    .story-card { padding: 18px; }
    .story-card h3 { font-family: 'Newsreader', Georgia, serif; font-size: 1.3rem; line-height: 1.22; margin-bottom: 8px; }
    .story-card p { font-size: 14px; color: #363633; margin-bottom: 12px; }
    .meta-footer { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--muted); }

    .sidebar { display: flex; flex-direction: column; gap: 24px; }
    .sidebar-box { padding: 18px; }
    .sidebar-heading { font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 2px solid var(--border-dark); padding-bottom: 8px; margin-bottom: 14px; }

    .brief-list { list-style: none; }
    .brief-list li { padding: 10px 0; border-bottom: 1px solid var(--border); }
    .brief-list li:last-child { border-bottom: none; padding-bottom: 0; }
    .brief-time { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--accent); display: block; margin-bottom: 2px; }
    .brief-title { font-size: 14px; font-weight: 600; line-height: 1.35; display: block; }

    .orders-table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .orders-table th { text-align: left; font-family: 'IBM Plex Mono', monospace; font-size: 11px; text-transform: uppercase; color: var(--muted); border-bottom: 1px solid var(--border); padding-bottom: 6px; }
    .orders-table td { padding: 8px 0; border-bottom: 1px solid #eceae2; }
    .rank-badge { font-family: 'IBM Plex Mono', monospace; font-size: 11px; background: var(--tag-bg); padding: 2px 6px; font-weight: 600; }

    .section-divider { margin-top: 40px; border-top: 2px solid var(--border-dark); padding-top: 20px; }
    .archive-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
    .archive-header h2 { font-family: 'IBM Plex Mono', monospace; font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; }
    .archive-search { border: 1px solid var(--border-dark); background: var(--paper); padding: 6px 10px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; min-width: 240px; color: var(--ink); }

    .archive-row { display: grid; grid-template-columns: 120px 130px 1fr; gap: 16px; padding: 14px 18px; border-bottom: 1px solid var(--border); align-items: center; font-size: 14px; }
    .archive-row:last-child { border-bottom: none; }
    .archive-date { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted); }
    .archive-cat { font-family: 'IBM Plex Mono', monospace; font-size: 11px; background: var(--tag-bg); padding: 3px 8px; text-align: center; text-transform: uppercase; }
    .empty-state { padding: 20px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted); text-align: center; }

    dialog { max-width: 680px; width: 92%; margin: auto; border: 1px solid var(--border-dark); background: var(--paper); padding: 28px; color: var(--ink); }
    dialog::backdrop { background: rgba(20, 20, 19, 0.65); }

    .modal-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 1px solid var(--border); padding-bottom: 14px; margin-bottom: 16px; }
    .modal-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .modal-close { background: none; border: 1px solid var(--border-dark); padding: 4px 10px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; cursor: pointer; }
    .modal-body p { margin-bottom: 14px; font-size: 15px; }

    .form-group { margin-bottom: 14px; }
    .form-group label { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; text-transform: uppercase; margin-bottom: 6px; color: var(--muted); }
    .form-group input, .form-group textarea { width: 100%; border: 1px solid var(--border-dark); padding: 9px 11px; font-family: 'Inter', sans-serif; font-size: 14px; background: var(--bg); color: var(--ink); }

    .editor-status { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #2f7d32; margin-bottom: 12px; }

    footer { border-top: 3px double var(--border-dark); background: var(--paper); padding: 28px 0; font-size: 13px; color: var(--muted); }
    .footer-inner { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px; }

    @media (max-width: 860px) {
      .masthead-top { grid-template-columns: 1fr; text-align: center; }
      .masthead-actions { justify-content: center; }
      .front-page-grid, .secondary-grid { grid-template-columns: 1fr; }
      .archive-row { grid-template-columns: 1fr; gap: 6px; }
      .archive-search { width: 100%; }
    }

    @media print {
      .utility-bar, header.masthead, .wire-banner, main, footer { display: none !important; }
      dialog#article-modal { display: block !important; position: static; width: 100%; max-width: none; border: none; padding: 0; }
      .modal-actions { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="utility-bar">
    <div class="container utility-inner">
      <span><span class="status-dot"></span>DEFCON 4 — Peacetime Readiness</span>
      <span id="clock-display">Public Affairs Office • Official Press Portal</span>
    </div>
  </div>

  <header class="masthead">
    <div class="container">
      <div class="masthead-top">
        <div class="edition-info">
          <div>VOL. IV • NO. 18</div>
          <div>DECEMBER 20, 2026</div>
        </div>
        <div class="brand-title">
          <h1>The Garrison Chronicle</h1>
          <div class="brand-subtitle">Official News Service of the Armed Forces</div>
        </div>
        <div class="masthead-actions">
          <a href="https://www.roblox.com/" class="btn-outline" target="_blank" rel="noopener noreferrer">Roblox Group ↗</a>
          <button type="button" id="editor-open-btn" class="btn-outline">Draft / Export JSON</button>
        </div>
      </div>

      <nav class="sections-nav" id="category-nav">
        <button type="button" class="active" data-filter="all">Front Page</button>
        <button type="button" data-filter="Operations">Operations</button>
        <button type="button" data-filter="Logistics">Logistics</button>
        <button type="button" data-filter="Diplomacy">Diplomacy</button>
        <button type="button" data-filter="Training">Training &amp; Doctrine</button>
      </nav>
    </div>
  </header>

  <div class="wire-banner">
    <div class="container wire-inner">
      <div class="wire-left">
        <span class="wire-label">Notice</span>
        <span>Basic Combat Training cycles run daily at 18:00 EST at Fort Valiant. Enlisted personnel must attend in regulation uniform.</span>
      </div>
      <span class="feed-badge" id="feed-status">Feed: loading...</span>
    </div>
  </div>

  <main class="container" id="front-page">
    <div class="front-page-grid">
      <div>
        <article class="lead-article" id="lead-slot"></article>
        <div class="secondary-grid" id="secondary-stories"></div>
      </div>

      <aside class="sidebar">
        <div class="sidebar-box">
          <div class="sidebar-heading">Latest Wire Briefs</div>
          <ul class="brief-list" id="wire-briefs-list"></ul>
        </div>

        <div class="sidebar-box" id="orders">
          <div class="sidebar-heading">General Orders — Promotions</div>
          <table class="orders-table">
            <thead>
              <tr><th>Username</th><th>New Rank</th><th>Unit</th></tr>
            </thead>
            <tbody>
              <tr><td>Kestrel_Actual</td><td><span class="rank-badge">1LT</span></td><td>3rd ID</td></tr>
              <tr><td>ValkyrieActual</td><td><span class="rank-badge">SGT</span></td><td>MP Corps</td></tr>
              <tr><td>Ironclad_99</td><td><span class="rank-badge">CPL</span></td><td>1st Recon</td></tr>
              <tr><td>Bramwell_RBLX</td><td><span class="rank-badge">PFC</span></td><td>Infantry</td></tr>
            </tbody>
          </table>
        </div>
      </aside>
    </div>

    <section class="section-divider" id="archive">
      <div class="archive-header">
        <h2>Official Press Releases &amp; Orders Archive</h2>
        <input type="search" id="archive-search" class="archive-search" placeholder="Search headlines, dates, or category..." aria-label="Search archive" />
      </div>
      <div class="archive-list" id="archive-list"></div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <div>
        <strong>The Garrison Chronicle</strong> — Public Affairs &amp; Information Directorate.<br />
        An independent community news publication for our Roblox military roleplay group. Not affiliated with Roblox Corporation.
      </div>
      <div>Editor Desk: jrnava1014@gmail.com • Static JSON Edition</div>
    </div>
  </footer>

  <!-- Article Reader Modal -->
  <dialog id="article-modal">
    <div class="modal-header">
      <div>
        <span class="kicker" id="modal-kicker">DISPATCH</span>
        <h2 id="modal-title" style="font-family: 'Newsreader', Georgia, serif; font-size: 1.65rem; line-height: 1.2;">Article Title</h2>
        <div id="modal-meta" style="font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--muted); margin-top: 6px;"></div>
      </div>
      <div class="modal-actions">
        <button type="button" class="modal-close" id="print-article-btn">PRINT</button>
        <button type="button" class="modal-close" id="close-article-btn">CLOSE [X]</button>
      </div>
    </div>
    <div class="modal-body" id="modal-body"></div>
  </dialog>

  <!-- Draft & Export dispatches.json Modal -->
  <dialog id="editor-modal">
    <div class="modal-header">
      <div>
        <span class="kicker">Public Affairs Desk</span>
        <h2 style="font-family: 'Newsreader', Georgia, serif; font-size: 1.5rem;">Draft &amp; Export dispatches.json</h2>
      </div>
      <button type="button" class="modal-close" id="close-editor-btn">CLOSE [X]</button>
    </div>

    <div class="editor-status">Add a dispatch below to preview locally, then download dispatches.json and commit it to GitHub to publish for everyone.</div>
    <form id="publish-form">
      <div class="form-group">
        <label for="new-kicker">Section / Kicker</label>
        <input type="text" id="new-kicker" maxlength="60" placeholder="e.g. Operations &amp; Deployments" required />
      </div>
      <div class="form-group">
        <label for="new-category">Category (for filtering)</label>
        <input type="text" id="new-category" maxlength="30" placeholder="Operations, Logistics, Diplomacy, or Training" required />
      </div>
      <div class="form-group">
        <label for="new-title">Headline</label>
        <input type="text" id="new-title" maxlength="160" placeholder="Enter dispatch headline" required />
      </div>
      <div class="form-group">
        <label for="new-body">Body Paragraphs (separate paragraphs with a blank line)</label>
        <textarea id="new-body" rows="5" maxlength="8000" placeholder="Write the full dispatch here..." required></textarea>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button type="submit" class="btn-accent">Add to Preview</button>
        <button type="button" class="btn-outline" id="download-json-btn">Download dispatches.json</button>
        <button type="button" class="btn-outline" id="copy-json-btn">Copy JSON</button>
      </div>
    </form>
  </dialog>

  <script>
    const DEFAULT_ARTICLES = [
      {
        id: "lead",
        kicker: "Operations & Deployments",
        title: "3rd Infantry Division Completes Joint Border Exercise at Fort Valiant",
        date: "2026-12-20",
        category: "Operations",
        author: "Capt. M. Vance",
        paragraphs: [
          "FORT VALIANT — More than 65 enlisted soldiers and non-commissioned officers participated in a two-hour defensive readiness drill across the northern sector of Fort Valiant this weekend, testing communications discipline and checkpoint response times.",
          "Commanding officers confirmed that perimeter reinforcement times improved by nearly four minutes compared to last month's inspection, following updates to radio callout protocols and squad rally points.",
          "All participating squad leaders are instructed to submit attendance logs to Battalion Headquarters no later than Sunday at 22:00 EST so service ribbons and promotion points can be credited."
        ]
      },
      {
        id: "uniform",
        kicker: "Logistics & Policy",
        title: "DIR-089: Regulation Combat Uniform & Weapon Loadout Standardization",
        date: "2026-12-18",
        category: "Logistics",
        author: "Logistics Bureau",
        paragraphs: [
          "Effective Monday, all enlisted personnel (E-1 through E-4) must wear the standard woodland fatigues available in the official Roblox group store during scheduled patrols and inspections.",
          "Non-regulation accessories, oversized headwear, and unauthorized melee items are prohibited while on duty at main installations."
        ]
      },
      {
        id: "treaty",
        kicker: "Foreign Affairs",
        title: "PAO-041: Mutual Defense & Joint Training Accord Signed with Allied Forces",
        date: "2026-12-12",
        category: "Diplomacy",
        author: "Public Affairs Office",
        paragraphs: [
          "High Command representatives finalized a joint training agreement this week allowing scheduled weekend raid defense scrimmages and shared officer training seminars.",
          "Further scheduling details will be posted on the front page ahead of next month's joint maneuvers."
        ]
      }
    ];

    let allArticles = [...DEFAULT_ARTICLES];
    let activeFilter = "all";
    let searchTerm = "";

    function sanitizeKey(key) {
      return /^[a-zA-Z0-9_-]{1,64}$/.test(String(key)) ? String(key) : null;
    }

    function getFilteredArticles() {
      return allArticles.filter((art) => {
        const matchesCat = activeFilter === "all" ||
          (art.category || "").toLowerCase() === activeFilter.toLowerCase();
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch = !q ||
          (art.title || "").toLowerCase().includes(q) ||
          (art.category || "").toLowerCase().includes(q) ||
          (art.date || "").toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      });
    }

    function renderAll() {
      const leadSlot = document.getElementById("lead-slot");
      const secondaryGrid = document.getElementById("secondary-stories");
      const wireList = document.getElementById("wire-briefs-list");
      const archiveList = document.getElementById("archive-list");

      const visible = getFilteredArticles();
      leadSlot.replaceChildren();
      secondaryGrid.replaceChildren();
      wireList.replaceChildren();
      archiveList.replaceChildren();

      if (visible.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "No dispatches match the current filter or search.";
        archiveList.appendChild(empty);
        leadSlot.appendChild(empty.cloneNode(true));
        return;
      }

      // Lead article
      const lead = visible[0];
      const leadKicker = document.createElement("span");
      leadKicker.className = "kicker";
      leadKicker.textContent = lead.kicker || "Dispatch";

      const leadH2 = document.createElement("h2");
      leadH2.textContent = lead.title;

      const byline = document.createElement("div");
      byline.className = "byline";
      const authorSpan = document.createElement("span");
      authorSpan.textContent = `By ${lead.author || "Public Affairs Office"}`;
      const dateSpan = document.createElement("span");
      dateSpan.textContent = `Published ${lead.date}`;
      byline.append(authorSpan, dateSpan);

      const photo = document.createElement("div");
      photo.className = "article-photo";
      const photoSpan = document.createElement("span");
      photoSpan.textContent = "[REPLACE WITH IN-GAME SCREENSHOT: /images/fort-valiant-drill.png]";
      photo.appendChild(photoSpan);

      const caption = document.createElement("div");
      caption.className = "photo-caption";
      caption.textContent = "Official field photography — Public Affairs Office.";

      leadSlot.append(leadKicker, leadH2, byline, photo, caption);

      (lead.paragraphs || []).slice(0, 2).forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        leadSlot.appendChild(p);
      });

      const leadBtn = document.createElement("button");
      leadBtn.type = "button";
      leadBtn.className = "read-more";
      leadBtn.dataset.articleKey = lead.id;
      leadBtn.textContent = "Read Full Dispatch →";
      leadSlot.appendChild(leadBtn);

      // Secondary cards
      visible.slice(1, 5).forEach((art) => {
        const card = document.createElement("article");
        card.className = "story-card";

        const kicker = document.createElement("span");
        kicker.className = "kicker";
        kicker.textContent = art.kicker || "Dispatch";

        const h3 = document.createElement("h3");
        h3.textContent = art.title;

        const p = document.createElement("p");
        const first = (art.paragraphs && art.paragraphs[0]) ? art.paragraphs[0] : "";
        p.textContent = first.length > 140 ? `${first.slice(0, 140)}...` : first;

        const meta = document.createElement("div");
        meta.className = "meta-footer";
        meta.textContent = `${art.date} • ${art.category || "News"}`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "read-more";
        btn.dataset.articleKey = art.id;
        btn.textContent = "Read Dispatch →";

        card.append(kicker, h3, p, meta, btn);
        secondaryGrid.appendChild(card);
      });

      // Wire briefs (latest 4 across all articles)
      allArticles.slice(0, 4).forEach((art) => {
        const li = document.createElement("li");
        const t = document.createElement("span");
        t.className = "brief-time";
        t.textContent = art.date;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "read-more brief-title";
        btn.dataset.articleKey = art.id;
        btn.textContent = art.title;
        li.append(t, btn);
        wireList.appendChild(li);
      });

      // Archive rows
      visible.forEach((art) => {
        const row = document.createElement("div");
        row.className = "archive-row";

        const dateEl = document.createElement("span");
        dateEl.className = "archive-date";
        dateEl.textContent = art.date;

        const catEl = document.createElement("span");
        catEl.className = "archive-cat";
        catEl.textContent = art.category || "News";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "read-more";
        btn.dataset.articleKey = art.id;
        btn.textContent = art.title;

        row.append(dateEl, catEl, btn);
        archiveList.appendChild(row);
      });
    }

    async function loadDispatchesJson() {
      const status = document.getElementById("feed-status");
      try {
        const res = await fetch("./dispatches.json", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          allArticles = data.filter((a) => sanitizeKey(a.id) && a.title);
          status.textContent = `Feed: dispatches.json (${allArticles.length})`;
        } else {
          status.textContent = "Feed: built-in defaults";
        }
      } catch (err) {
        status.textContent = "Feed: built-in fallback";
      }
      renderAll();
    }

    function openArticle(key) {
      const safeKey = sanitizeKey(key);
      const data = allArticles.find((a) => a.id === safeKey);
      if (!data) return;

      document.getElementById("modal-kicker").textContent = data.kicker || "DISPATCH";
      document.getElementById("modal-title").textContent = data.title;
      document.getElementById("modal-meta").textContent = `${data.date} • ${data.author || "Public Affairs Office"} • ${data.category || "News"}`;

      const bodyEl = document.getElementById("modal-body");
      bodyEl.replaceChildren();
      (data.paragraphs || []).forEach((text) => {
        const p = document.createElement("p");
        p.textContent = String(text);
        bodyEl.appendChild(p);
      });

      document.getElementById("article-modal").showModal();
    }

    // Event bindings
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-article-key]");
      if (trigger) openArticle(trigger.dataset.articleKey);
    });

    document.getElementById("category-nav").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      document.querySelectorAll("#category-nav button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderAll();
    });

    document.getElementById("archive-search").addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderAll();
    });

    document.getElementById("close-article-btn").addEventListener("click", () => {
      document.getElementById("article-modal").close();
    });

    document.getElementById("print-article-btn").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("editor-open-btn").addEventListener("click", () => {
      document.getElementById("editor-modal").showModal();
    });

    document.getElementById("close-editor-btn").addEventListener("click", () => {
      document.getElementById("editor-modal").close();
    });

    document.getElementById("publish-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const kicker = document.getElementById("new-kicker").value.trim();
      const category = document.getElementById("new-category").value.trim();
      const title = document.getElementById("new-title").value.trim();
      const paragraphs = document.getElementById("new-body").value
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      if (!title || paragraphs.length === 0) return;

      const entry = {
        id: `dispatch_${Date.now()}`,
        kicker,
        title,
        date: new Date().toISOString().split("T")[0],
        category,
        author: "Public Affairs Office",
        paragraphs
      };

      allArticles.unshift(entry);
      renderAll();
      e.target.reset();
    });

    document.getElementById("download-json-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(allArticles, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "dispatches.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("copy-json-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(allArticles, null, 2));
        alert("dispatches.json copied to clipboard.");
      } catch {
        alert("Copy failed—use Download dispatches.json instead.");
      }
    });

    loadDispatchesJson();
  </script>
</body>
</html>
