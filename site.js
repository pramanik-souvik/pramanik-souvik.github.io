/* ============================================================
   Souvik Pramanik — site content and behaviour.
   Edit SITE below (and pubs.js for papers) to update the site.
   ============================================================ */

const SITE = {
    email: "pramanik-souvik@protonmail.com",
    links: {
        scholar: "https://scholar.google.com/citations?user=nfpXz9gAAAAJ&hl=en",
        researchgate: "https://www.researchgate.net/profile/Souvik-Pramanik-3",
        github: "https://github.com/pramanik-souvik",
        linkedin: "https://www.linkedin.com/in/pramaniksouvik/"
    },

    themes: {
        nlp: { name: "Low-resource NLP & LLMs", short: "NLP & LLMs", page: "research.html#nlp" },
        vlm: { name: "Vision-language & multimodal", short: "Vision & multimodal", page: "research.html#vlm" },
        med: { name: "Medical AI & quantum ML", short: "Medical & quantum", page: "research.html#med" },
        collab: { name: "Collaborative work", short: "Collaborations", page: "research.html#collab" }
    },

    /* newest first; the first 5 show on the home page */
    news: [
        ["2026-09", "Paper on edge-native autonomous manipulation with hybrid imitation and reinforcement learning at <b>IEEE AIBThings 2026</b>."],
        ["2026-09", "Posted <i>From Knowledge to Legitimacy</i>, a problem-discovery study of AI implementation readiness in public health surveillance, on arXiv."],
        ["2026-08", "Three papers at <b>MMAR 2026</b>, including quantum-enhanced fine-grained hematologic cell classification."],
        ["2026-07", "Joined the <b>Systems on Embodied AI Lab (SEAL)</b> at North South University as a Research Assistant."],
        ["2026-07", "Four papers at <b>ICAISF 2026</b>, including a leakage-safe multimodal medical benchmark and FSM-LoRA."],
        ["2026-05", "Released <b>MultiSoc-4D</b> (first author) on arXiv: a benchmark for instruction-induced label collapse in LLM annotation of Bengali social media."],
        ["2026-04", "First-author paper on YOLO variants for classroom behavior detection at <b>IEEE QPAIN 2026</b>, and three papers at <b>ICIICE 2026</b>."],
        ["2026-03", "Six papers at <b>IEEE SATC 2026</b>, covering vision-language models, sentiment analysis, bone fracture detection and blockchain systems."],
        ["2026-03", "Joined <b>QuICK Research Lab</b> as a Research Assistant, working on quantum machine learning for medical imaging."],
        ["2026-02", "Paper on ensemble classifiers for cardiovascular disease detection at <b>ICSADL 2026</b>."]
    ],

    selected: [
        {
            key: "MultiSoc", theme: "nlp", label: "arXiv 2026 · first author",
            blurb: "When an LLM must choose from a fixed label set, the instruction itself can push its answers toward a few classes. A four-task Bengali social media benchmark built to measure that collapse."
        },
        {
            key: "MemeNet", theme: "vlm", label: "Preprint 2026 · first author",
            blurb: "Memes carry meaning in the gap between picture and caption, which text-only models miss. BMN combines visual and textual features to classify the sentiment of Bengali memes."
        },
        {
            key: "YOLO Variants", theme: "vlm", label: "IEEE QPAIN 2026 · first author",
            blurb: "YOLOv9m, YOLOv10m, YOLO11m and YOLOv12m compared on five classroom behaviors, plus an improved YOLOv12m."
        },
        {
            key: "Hematologic", theme: "med", label: "MMAR 2026",
            blurb: "A ResNet18 backbone with adjoint-differentiable variational quantum circuit heads for fine-grained blood cell classification on small medical datasets."
        }
    ],

    projects: [
        {
            group: "Research code", title: "Anatomy-informed masking for brain tumor MRI", year: "2026", theme: "med",
            desc: "A five-seed, leakage-checked audit of anatomy-aware SimMIM pretraining for Swin-Tiny, with paired and equivalence tests. It shows how a single-run ablation can overstate a gain that does not hold across seeds.",
            tags: ["PyTorch", "Swin", "SimMIM", "statistics"], url: "https://github.com/pramanik-souvik/Anatomy-Informed-Masking-Brain-Tumor-Classification"
        },
        {
            group: "Research code", title: "Readiness audit of explainable AI in Dhaka", year: "2026", theme: "med",
            desc: "18 readiness indicators applied to an explainable AI model for occupational lung-disease surveillance. Pooled AUC of 0.90 falls to 0.56 within occupations and 0.49 on unseen ones; 5 of 18 criteria are met.",
            tags: ["scikit-learn", "XAI", "public health"], url: "https://github.com/pramanik-souvik/xai-readiness-audit-dhaka"
        },
        {
            group: "Research code", title: "Hateful meme detection with VLMs", year: "2026", theme: "vlm",
            desc: "Fine-tuned CLIP, BLIP, FLAVA, SigLIP and ViLT against late-fusion baselines and a small from-scratch VLM, with the energy and emissions of every run logged.",
            tags: ["CLIP", "BLIP", "ViLT", "CodeCarbon"], url: "https://github.com/pramanik-souvik/multimodal-facebook-hateful-meme-detection"
        },
        {
            group: "Research code", title: "Classroom behavior detection with YOLO", year: "2026", theme: "vlm",
            desc: "Training and evaluation notebooks for four YOLO generations on five student behaviors, the code behind the QPAIN 2026 paper.",
            tags: ["Ultralytics", "YOLOv12", "detection"], url: "https://github.com/pramanik-souvik/classroom-behavior-detection-yolo"
        },
        {
            group: "Research code", title: "Quantum transfer learning for bone fractures", year: "2025", theme: "med",
            desc: "Ten CNN backbones paired with a PennyLane variational quantum circuit head for ten-class fracture X-ray classification.",
            tags: ["PennyLane", "PyTorch", "QML"], url: "https://github.com/pramanik-souvik/bone-fracture-detection-using-quantum-machine-learning"
        },
        {
            group: "Research code", title: "Bengali sentiment benchmarks", year: "2025", theme: "nlp",
            desc: "SentNoB, Bengali drama comments and movie reviews: TF-IDF baselines against fine-tuned BanglaBERT, XLM-RoBERTa and prompted LLMs.",
            tags: ["BanglaBERT", "XLM-R", "LLMs"], url: "https://github.com/pramanik-souvik/SentNob-Bengali-Sentiment-Analysis"
        },
        {
            group: "Engineering", title: "Multi-threaded HTTP server", year: "2025", theme: "collab",
            desc: "A static file server written from raw POSIX sockets in C++17, with a custom thread pool and path-traversal protection.",
            tags: ["C++17", "sockets", "concurrency"], url: "https://github.com/pramanik-souvik/simple-http-server"
        },
        {
            group: "Engineering", title: "mini-malloc", year: "2025", theme: "collab",
            desc: "malloc, free, calloc and realloc on top of sbrk with a first-fit block list, written to understand what an allocator actually does.",
            tags: ["C", "memory", "systems"], url: "https://github.com/pramanik-souvik/mini-malloc"
        },
        {
            group: "Engineering", title: "Glass Mac Suite", year: "2026", theme: "collab",
            desc: "Three small macOS apps: a notch hub, a keyboard launcher and a desktop launcher with focus modes.",
            tags: ["Swift", "AppKit", "macOS"], url: "https://github.com/pramanik-souvik/glass-mac-suite"
        },
        {
            group: "Engineering", title: "README generator", year: "2025", theme: "collab",
            desc: "A browser tool for writing GitHub READMEs with live Markdown preview, badges and a license picker.",
            tags: ["JavaScript", "web"], url: "https://github.com/pramanik-souvik/readme-generator"
        }
    ],

    experience: [
        {
            when: "Jul 2026 – present", role: "Research Assistant", org: "Systems on Embodied AI Lab (SEAL), North South University", url: "https://seal-nsu.github.io/", current: true,
            points: ["Research on language models and embedded/embodied AI, with a focus on Bengali and other low-resource languages.",
                "Build LoRA/QLoRA fine-tuning and evaluation pipelines for open LLMs (Llama 3.x, Qwen 2.5, Mistral)."]
        },
        {
            when: "Mar 2026 – Jul 2026", role: "Research Assistant", org: "QuICK Research Lab", url: "https://www.linkedin.com/company/quick-research-lab/",
            points: ["Built hybrid quantum-classical classifiers (CNN backbones with PennyLane variational quantum circuit heads) for bone fracture X-rays and fine-grained blood cell images.",
                "Co-authored the MMAR 2026 paper on quantum-enhanced hematologic cell classification."]
        },
        {
            when: "May 2024 – Mar 2026", role: "Undergraduate Student Researcher", org: "North South University", url: "",
            points: ["Led MultiSoc-4D and Bengali MemeNet, and published a first-author paper at IEEE QPAIN 2026.",
                "Ran Bengali NLP studies on sentiment, dialects and question answering.",
                "Co-authored papers at IEEE SATC, ICSADL and ICIICE 2026."]
        }
    ],

    education: [
        { when: "2021 – 2027 (expected Jan)", role: "B.Sc. in Computer Science and Engineering", org: "North South University, Dhaka · Major in Artificial Intelligence" },
        { when: "2020", role: "Higher Secondary Certificate (Science)", org: "Milestone College, Dhaka" },
        { when: "2018", role: "Secondary School Certificate (Science)", org: "Rajshahi B.B. Hindu Academy School, Rajshahi" }
    ],

    skills: [
        ["Languages", "Python, C, C++, Java, JavaScript/TypeScript, SQL, Bash"],
        ["Deep learning", "PyTorch, TensorFlow/Keras, Hugging Face Transformers, PEFT (LoRA, QLoRA), Ultralytics YOLO, timm"],
        ["NLP & LLMs", "BERT family, Llama, Qwen, Mistral, Gemma, prompting and zero-shot evaluation, RAG, LangChain"],
        ["Vision & multimodal", "CLIP, BLIP, ViLT, FLAVA, SigLIP, Vision Transformers, OpenCV"],
        ["Quantum ML", "PennyLane, variational quantum circuits, hybrid quantum-classical models"],
        ["Data & ML", "scikit-learn, XGBoost, LightGBM, pandas, NumPy, Matplotlib, Seaborn"],
        ["Research", "Dataset construction and annotation, benchmark design, statistical testing, multi-seed evaluation, leakage auditing"],
        ["Tools", "Git, Linux, Docker, LaTeX, Jupyter, Weights & Biases, TensorBoard"],
        ["Spoken", "Bengali (native), English (professional working proficiency)"]
    ]
};

/* ============================================================
   Helpers
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PUBS = window.PUBS || [];
const monthName = ym => new Date(ym + "-01T00:00:00").toLocaleString("en", { month: "short", year: "numeric" });
const findPub = key => PUBS.find(p => p.title.includes(key));
const ext = url => `href="${url}" target="_blank" rel="noopener"`;
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}

function bibtex(p) {
    const last = p.bibAuthors[0].split(" ").pop().toLowerCase().replace(/[^a-z]/g, "");
    const word = p.title.split(/[\s:]+/).find(w => w.length > 3).toLowerCase().replace(/[^a-z0-9]/g, "");
    const y = p.date.slice(0, 4), key = `${last}${y}${word}`, au = p.bibAuthors.join(" and ");
    if (p.type === "conf") return `@inproceedings{${key},\n  title     = {${p.title}},\n  author    = {${au}},\n  booktitle = {Proceedings of the ${p.venueFull}},\n  year      = {${y}},\n  doi       = {${p.doi}}\n}`;
    if (p.arxiv) return `@misc{${key},\n  title         = {${p.title}},\n  author        = {${au}},\n  year          = {${y}},\n  eprint        = {${p.arxiv}},\n  archivePrefix = {arXiv},\n  doi           = {${p.doi}}\n}`;
    return `@misc{${key},\n  title        = {${p.title}},\n  author       = {${au}},\n  year         = {${y}},\n  howpublished = {Preprint},\n  doi          = {${p.doi}}\n}`;
}

function copyBib(p) {
    const text = bibtex(p);
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(() => toast("BibTeX copied"))
        .catch(() => window.prompt("Copy BibTeX:", text));
}

/* ============================================================
   Figure 1: every paper, by theme (rows) and month (columns)
   ============================================================ */
function renderFigure(host, { onTheme, onDot } = {}) {
    if (!host || !PUBS.length) return;
    const months = [];
    const [minY, minM] = PUBS.map(p => p.date).sort()[0].split("-").map(Number);
    const [maxY, maxM] = PUBS.map(p => p.date).sort().at(-1).split("-").map(Number);
    for (let y = minY, m = minM; y < maxY || (y === maxY && m <= maxM); m === 12 ? (y++, m = 1) : m++)
        months.push(`${y}-${String(m).padStart(2, "0")}`);

    const rows = Object.keys(SITE.themes);
    const W = 760, left = 150, right = 16, top = 14, rowH = 64, bottom = 34;
    const colW = (W - left - right) / months.length;
    const H = top + rows.length * rowH + bottom;
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "fig-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `Scatter of ${PUBS.length} papers by research theme and month`);

    const el = (tag, attrs, text) => {
        const n = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
        if (text) n.textContent = text;
        svg.append(n);
        return n;
    };

    rows.forEach((r, i) => {
        const y = top + i * rowH + rowH / 2;
        el("line", { x1: left - 8, x2: W - right, y1: y, y2: y, class: "gridline" });
        const lab = el("text", { x: 0, y: y + 4, class: "row-label", "data-theme": r, tabindex: 0 }, SITE.themes[r].short);
        lab.addEventListener("click", () => onTheme && onTheme(r));
        lab.addEventListener("keydown", e => { if (e.key === "Enter") onTheme && onTheme(r); });
    });

    months.forEach((m, j) => {
        const x = left + j * colW + colW / 2;
        const [yy, mm] = m.split("-");
        if (mm === "01" || j === 0 || mm === "07") el("text", { x, y: H - 10, "text-anchor": "middle", "font-size": 10 }, mm === "01" || j === 0 ? `${new Date(m + "-01T00:00:00").toLocaleString("en", { month: "short" })} ${yy}` : new Date(m + "-01T00:00:00").toLocaleString("en", { month: "short" }));
        else el("text", { x, y: H - 10, "text-anchor": "middle", "font-size": 9, opacity: .55 }, new Date(m + "-01T00:00:00").toLocaleString("en", { month: "narrow" }));
    });

    const tip = $(".tip") || Object.assign(document.createElement("div"), { className: "tip" });
    if (!tip.isConnected) document.body.append(tip);

    const cells = {};
    PUBS.forEach((p, i) => {
        const key = p.theme + p.date;
        const k = (cells[key] = (cells[key] || 0) + 1) - 1;
        const r = rows.indexOf(p.theme), j = months.indexOf(p.date);
        const off = [[0, 0], [0, -16], [0, 16], [-15, -8], [15, 8], [-15, 8], [15, -8]][k] || [0, 0];
        const cx = left + j * colW + colW / 2 + off[0];
        const cy = top + r * rowH + rowH / 2 + off[1];
        const color = `var(--c-${p.theme})`;
        const c = el("circle", {
            cx, cy, r: 6.5, class: "dot", tabindex: 0, "data-i": i, "data-theme": p.theme,
            fill: p.type === "conf" ? color : "var(--paper)", stroke: color, "stroke-width": p.first ? 3.2 : 1.8,
            "aria-label": p.title
        });
        const show = e => {
            tip.innerHTML = `<small>${p.venue} · ${monthName(p.date)}${p.first ? " · first author" : ""}</small>${esc(p.title)}`;
            const b = (e.touches ? e.touches[0] : e);
            const bx = b && b.clientX !== undefined ? b.clientX : c.getBoundingClientRect().left;
            const by = b && b.clientY !== undefined ? b.clientY : c.getBoundingClientRect().top;
            tip.style.left = Math.min(bx + 14, innerWidth - 336) + "px";
            tip.style.top = (by + 16) + "px";
            tip.classList.add("show");
        };
        c.addEventListener("mousemove", show);
        c.addEventListener("focus", show);
        c.addEventListener("mouseleave", () => tip.classList.remove("show"));
        c.addEventListener("blur", () => tip.classList.remove("show"));
        c.addEventListener("click", () => onDot ? onDot(p, i) : window.open(p.url, "_blank", "noopener"));
        c.addEventListener("keydown", e => { if (e.key === "Enter") c.dispatchEvent(new Event("click")); });
    });

    host.innerHTML = "";
    host.append(svg);
    return {
        highlight(theme) {
            $$(".dot", svg).forEach(d => d.classList.toggle("dim", theme !== "all" && d.dataset.theme !== theme));
            $$(".row-label", svg).forEach(l => l.classList.toggle("on", l.dataset.theme === theme));
        }
    };
}

function legendHTML() {
    const dot = (fill, sw) => `<svg viewBox="0 0 14 14"><circle cx="7" cy="7" r="5" fill="${fill}" stroke="var(--ink-2)" stroke-width="${sw}"/></svg>`;
    return `<div class="legend">
      <span>${dot("var(--ink-2)", 1.5)} Peer-reviewed</span>
      <span>${dot("var(--paper)", 1.5)} Preprint</span>
      <span>${dot("var(--paper)", 3)} First author (thick ring)</span>
      ${Object.entries(SITE.themes).map(([k, t]) => `<span><i class="swatch" style="background:var(--c-${k})"></i>${t.short}</span>`).join("")}
    </div>`;
}

/* ============================================================
   Page renderers
   ============================================================ */
const pages = {
    home() {
        const conf = PUBS.filter(p => p.type === "conf").length;
        $("#numbers").innerHTML = `
          <div><strong>${PUBS.length}</strong>papers &amp; preprints</div>
          <div><strong>${conf}</strong>peer-reviewed</div>
          <div><strong>${PUBS.filter(p => p.first).length}</strong>first-author</div>
          <div><strong>${new Set(PUBS.filter(p => p.type === "conf").map(p => p.venue)).size}</strong>conferences</div>`;

        renderFigure($("#fig1"), { onTheme: t => location.href = SITE.themes[t].page });
        $("#legend1").outerHTML = legendHTML();

        const news = $("#news");
        news.innerHTML = SITE.news.map(([d, t], i) => `<li class="${i >= 5 ? "extra" : ""}"><time datetime="${d}">${monthName(d)}</time><span>${t}</span></li>`).join("");
        $("#news-more").addEventListener("click", e => {
            news.classList.toggle("open");
            e.target.textContent = news.classList.contains("open") ? "Show fewer" : `Show all ${SITE.news.length} updates`;
        });
        $("#news-more").textContent = `Show all ${SITE.news.length} updates`;

        $("#selected").innerHTML = SITE.selected.map(s => {
            const p = findPub(s.key);
            return `<article class="card">
              <div class="meta"><span><i class="swatch" style="background:var(--c-${s.theme})"></i>${s.label}</span></div>
              <h3><a ${ext(p.url)}>${p.title}</a></h3>
              <p>${s.blurb}</p>
              <span class="go">Read the paper →</span>
            </article>`;
        }).join("");
    },

    research() {
        Object.keys(SITE.themes).forEach(t => {
            const host = $(`#refs-${t}`);
            if (!host) return;
            const list = PUBS.filter(p => p.theme === t);
            host.innerHTML = list.map(p => `<li><span class="v">${p.venue}</span><span><a ${ext(p.url)}>${p.title}</a>${p.first ? `<span class="first">first author</span>` : ""}</span></li>`).join("");
            const c = $(`#count-${t}`);
            if (c) c.textContent = `${list.length} papers · ${list.filter(p => p.type === "conf").length} peer-reviewed`;
            const tc = $(`#toc-${t}`);
            if (tc) tc.textContent = `${list.length} papers`;
        });
        const ev = $("#refs-eval");
        if (ev) ev.innerHTML = PUBS.filter(p => p.evaluation).map(p => `<li><span class="v">${p.venue}</span><span><a ${ext(p.url)}>${p.title}</a>${p.first ? `<span class="first">first author</span>` : ""}</span></li>`).join("");
    },

    publications() {
        const state = { theme: "all", type: "all", q: "" };
        let fig;
        const list = $("#publist");

        const draw = () => {
            const q = state.q.toLowerCase();
            const shown = PUBS.filter(p =>
                (state.theme === "all" || p.theme === state.theme) &&
                (state.type === "all" || (state.type === "first" ? p.first : p.type === state.type)) &&
                (!q || (p.title + " " + p.authors + " " + p.venueFull).toLowerCase().includes(q)));
            $("#count").textContent = `${shown.length} of ${PUBS.length} shown · newest first · my name in bold`;
            let html = "", year = "";
            shown.forEach(p => {
                const i = PUBS.indexOf(p), y = p.date.slice(0, 4);
                if (y !== year) { if (year) html += "</ol>"; html += `<h3 class="year">${y}</h3><ol class="pubs">`; year = y; }
                html += `<li class="pub" id="p${i}">
                  <span class="idx">[${p.type === "conf" ? "C" : "P"}${PUBS.filter(x => x.type === p.type).length - PUBS.filter(x => x.type === p.type).indexOf(p)}]</span>
                  <div>
                    <div class="t"><a ${ext(p.url)}>${p.title}</a></div>
                    <div class="a">${p.authors}</div>
                    <div class="v">${p.venueFull}, ${monthName(p.date)}</div>
                    <div class="links">
                      ${p.first ? `<span class="badge first">First author</span>` : ""}
                      <span class="badge ${p.type === "conf" ? "" : "pr"}">${p.type === "conf" ? "Peer-reviewed" : "Preprint"}</span>
                      <a ${ext(p.url)}>${p.linkLabel}</a>
                      ${p.code ? `<a ${ext(p.code)}>Code</a>` : ""}
                      <button type="button" data-bib="${i}">BibTeX</button>
                    </div>
                  </div></li>`;
            });
            list.innerHTML = html ? html + "</ol>" : `<p class="count" style="margin-top:20px">Nothing matches. Try clearing the search.</p>`;
            fig && fig.highlight(state.theme);
            $$("#theme-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === state.theme));
            $$("#type-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === state.type));
        };

        $("#theme-seg").innerHTML = `<button data-v="all">All</button>` + Object.entries(SITE.themes).map(([k, t]) => `<button data-v="${k}">${t.short}</button>`).join("");
        $("#type-seg").innerHTML = [["all", "Any"], ["conf", "Peer-reviewed"], ["pre", "Preprint"], ["first", "First author"]].map(([v, l]) => `<button data-v="${v}">${l}</button>`).join("");
        $("#theme-seg").addEventListener("click", e => { if (e.target.dataset.v) { state.theme = e.target.dataset.v; draw(); } });
        $("#type-seg").addEventListener("click", e => { if (e.target.dataset.v) { state.type = e.target.dataset.v; draw(); } });
        $("#search").addEventListener("input", e => { state.q = e.target.value; draw(); });
        list.addEventListener("click", e => { const b = e.target.closest("[data-bib]"); if (b) copyBib(PUBS[+b.dataset.bib]); });

        fig = renderFigure($("#fig1"), {
            onTheme: t => { state.theme = state.theme === t ? "all" : t; draw(); },
            onDot: (p, i) => {
                state.theme = "all"; state.type = "all"; state.q = ""; $("#search").value = ""; draw();
                const row = $(`#p${i}`);
                row.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
                row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
            }
        });
        $("#legend1").outerHTML = legendHTML();
        const h = location.hash.slice(1);
        if (SITE.themes[h]) state.theme = h;
        draw();
    },

    projects() {
        const groups = [...new Set(SITE.projects.map(p => p.group))];
        $("#projects").innerHTML = groups.map((g, gi) => `
          <section class="block rise" id="${g === "Engineering" ? "engineering" : "research-code"}">
            <div class="mlabel"><span class="num">§${gi + 1}</span>${g}
              <div class="mnote">${g === "Engineering" ? "Things I build to understand how systems work underneath." : "Code behind papers and audits. Each repository has a README with results and how to run it."}</div></div>
            <div><div class="cards">${SITE.projects.filter(p => p.group === g).map(p => `
              <article class="card">
                <div class="meta"><span>${g === "Engineering" ? "" : `<i class="swatch" style="background:var(--c-${p.theme})"></i>`}${p.year}</span><span>GitHub ↗</span></div>
                <h3><a ${ext(p.url)}>${p.title}</a></h3>
                <p>${p.desc}</p>
                <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
              </article>`).join("")}</div></div>
          </section>`).join("");
    },

    cv() {
        $("#exp").innerHTML = SITE.experience.map(e => `<li class="${e.current ? "" : "past"}">
            <div class="when">${e.when}</div><h3>${e.role}</h3>
            <div class="org">${e.url ? `<a ${ext(e.url)}>${e.org}</a>` : e.org}</div>
            <ul>${e.points.map(x => `<li>${x}</li>`).join("")}</ul></li>`).join("");
        $("#edu").innerHTML = SITE.education.map((e, i) => `<li class="${i ? "past" : ""}">
            <div class="when">${e.when}</div><h3>${e.role}</h3><div class="org">${e.org}</div></li>`).join("");
        $("#skills").innerHTML = SITE.skills.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
        const conf = PUBS.filter(p => p.type === "conf").length;
        $("#pubsummary").textContent = `${PUBS.length} papers and preprints, ${conf} of them peer-reviewed at IEEE and international conferences. ${PUBS.filter(p => p.first).length} as first author.`;
    }
};

/* ============================================================
   Shared chrome: theme, menu, reveal
   ============================================================ */
function initChrome() {
    const root = document.documentElement;
    const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    const btn = $(".theme-btn");
    const paint = () => { btn.innerHTML = root.dataset.theme === "dark" ? sun : moon; btn.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"); };
    paint();
    btn.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { }
        paint();
    });

    const menu = $(".menu-btn"), nav = $(".nav");
    menu.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menu.setAttribute("aria-expanded", open);
    });

    const rises = $$(".rise");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .05 });
        rises.forEach(r => io.observe(r));
    }
    const sweep = () => rises.forEach(r => { if (r.getBoundingClientRect().top < innerHeight) r.classList.add("in"); });
    addEventListener("scroll", sweep, { passive: true });
    addEventListener("hashchange", () => rises.forEach(r => r.classList.add("in")));
    if (location.hash) rises.forEach(r => r.classList.add("in"));
    setTimeout(sweep, 60);

    $$(".s-email").forEach(a => { a.href = "mailto:" + SITE.email; if (!a.textContent.trim()) a.textContent = SITE.email; });
    Object.entries(SITE.links).forEach(([k, v]) => $$(".s-" + k).forEach(a => { a.href = v; a.target = "_blank"; a.rel = "noopener"; }));
}

document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    if (pages[page]) pages[page]();
    initChrome();
});
