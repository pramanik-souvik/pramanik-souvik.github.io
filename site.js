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

    /* Fig. 1 on the home page. start/end are "YYYY-MM"; end null = ongoing.
       papers: substrings of paper titles in pubs.js, drawn as milestones. */
    positions: [
        { title: "Undergraduate researcher, NSU", start: "2024-05", end: "2026-03" },
        { title: "Research Assistant, QuICK Lab", start: "2026-03", end: "2026-07" },
        { title: "Research Assistant, SEAL", start: "2026-07", end: null }
    ],
    timeline: [
        { title: "Cardiovascular disease detection", theme: "med", start: "2025-02", end: "2026-02", papers: ["Cardiovascular Disease Detection"] },
        { title: "Bengali sentiment & emotion", theme: "nlp", start: "2025-03", end: "2026-04", papers: ["Advancing Sentiment Analysis with BERT", "Multi-Class Emotion Detection"] },
        { title: "Bone fracture: quantum & ViT", theme: "med", start: "2025-07", end: "2026-03", papers: ["Beyond Classical Limitations", "Compact Vision Transformers for BFMRX", "Bone Fracture Detection Using Vision Transformers"] },
        { title: "Classroom behavior (YOLO)", theme: "vlm", start: "2025-07", end: "2026-04", papers: ["YOLO Variants"] },
        { title: "Bengali MemeNet", theme: "vlm", start: "2025-09", end: "2026-01", papers: ["Bengali MemeNet"] },
        { title: "VLMs for genres & hateful memes", theme: "vlm", start: "2025-12", end: "2026-03", papers: ["Movie Genre Prediction", "Hateful Meme Detection"] },
        { title: "MultiSoc-4D benchmark", theme: "nlp", start: "2026-01", end: null, papers: ["MultiSoc-4D"] },
        { title: "Quantum blood-cell classification", theme: "med", start: "2026-03", end: "2026-08", papers: ["Hematologic Cell Classification"] },
        { title: "Leakage-safe medical benchmark", theme: "med", start: "2026-03", end: "2026-07", papers: ["Leakage-Safe Multimodal Medical"] },
        { title: "Energy-efficient LoRA (FSM-LoRA)", theme: "nlp", start: "2026-04", end: "2026-07", papers: ["FSM-LoRA"] },
        { title: "XAI readiness audit, Dhaka", theme: "med", start: "2026-06", end: null, papers: ["From Knowledge to Legitimacy"] },
        { title: "Brain MRI anatomy-aware masking", theme: "med", start: "2026-10", end: null, papers: [] }
    ],

    /* newest first; the first 3 show on the home page */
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
   Figure 1: a stacked timeline. Each paper is one tile in its
   month column, coloured by theme. Solid = peer-reviewed,
   light = preprint, white dot = first author.
   ============================================================ */
function renderFigure(host, { onTheme, onDot, chips = false } = {}) {
    if (!host || !PUBS.length) return;
    const months = [];
    const sorted = PUBS.map(p => p.date).sort();
    const [minY, minM] = sorted[0].split("-").map(Number);
    const [maxY, maxM] = sorted.at(-1).split("-").map(Number);
    for (let y = minY, m = minM; y < maxY || (y === maxY && m <= maxM); m === 12 ? (y++, m = 1) : m++)
        months.push(`${y}-${String(m).padStart(2, "0")}`);

    const themes = Object.keys(SITE.themes);
    const byMonth = months.map(m => PUBS.map((p, i) => ({ p, i })).filter(o => o.p.date === m)
        .sort((x, y) => themes.indexOf(x.p.theme) - themes.indexOf(y.p.theme) || (y.p.type === "conf") - (x.p.type === "conf")));
    const maxN = Math.max(...byMonth.map(c => c.length));
    const busiest = byMonth.findIndex(c => c.length === maxN);

    const narrow = host.clientWidth && host.clientWidth < 560;
    const W = narrow ? 420 : 760, padX = 6, gapY = narrow ? 5 : 6, top = 34, axis = 46;
    const colW = (W - padX * 2) / months.length;
    const tile = Math.min(34, Math.floor(colW - 7));
    const plotH = maxN * (tile + gapY);
    const H = top + plotH + axis;
    const base = top + plotH;
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "fig-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `${PUBS.length} papers stacked by month and coloured by research theme`);
    const el = (tag, attrs, text, parent = svg) => {
        const n = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
        if (text != null) n.textContent = text;
        parent.append(n);
        return n;
    };

    // faint guide lines every 2 papers
    for (let k = 2; k <= maxN; k += 2) {
        const y = base - k * (tile + gapY) + gapY / 2;
        el("line", { x1: padX, x2: W - padX, y1: y, y2: y, class: "gridline" });
    }
    el("line", { x1: padX, x2: W - padX, y1: base + 3, y2: base + 3, class: "baseline" });

    const tip = $(".tip") || Object.assign(document.createElement("div"), { className: "tip" });
    if (!tip.isConnected) document.body.append(tip);

    let order = 0;
    months.forEach((m, j) => {
        const cx = padX + j * colW + colW / 2;
        const d = new Date(m + "-01T00:00:00");
        const mon = d.toLocaleString("en", { month: "short" });
        el("text", { x: cx, y: base + 24, "text-anchor": "middle", class: "m-label" }, mon);
        if (j === 0 || m.endsWith("-01"))
            el("text", { x: cx, y: base + 40, "text-anchor": "middle", class: "y-label" }, m.slice(0, 4));

        const col = byMonth[j];
        if (!col.length) {
            el("circle", { cx, cy: base - 6, r: 2, class: "empty" });
            return;
        }
        el("text", {
            x: cx, y: base - col.length * (tile + gapY) - 8, "text-anchor": "middle",
            class: "count" + (j === busiest ? " peak" : "")
        }, col.length);

        col.forEach(({ p, i }, k) => {
            const x = cx - tile / 2, y = base - (k + 1) * (tile + gapY) + gapY;
            const color = `var(--c-${p.theme})`;
            const g = el("g", {
                class: "tile" + (p.type === "conf" ? "" : " pre"), tabindex: 0, role: "link",
                "data-theme": p.theme, "aria-label": `${p.title} (${p.venue}, ${monthName(p.date)})`,
                style: `--d:${order++ * 35}ms`
            });
            el("rect", {
                x, y, width: tile, height: tile, rx: tile * .21,
                fill: p.type === "conf" ? color : `color-mix(in srgb, ${color} 22%, var(--paper-2))`,
                stroke: color, "stroke-width": p.type === "conf" ? 0 : 1.6
            }, null, g);
            if (p.first) el("circle", { cx, cy: y + tile / 2, r: tile * .135, class: "first-dot", fill: p.type === "conf" ? "var(--paper)" : color }, null, g);

            const show = e => {
                tip.innerHTML = `<small>${SITE.themes[p.theme].short} · ${p.venue} · ${monthName(p.date)}${p.first ? " · first author" : ""}</small>${esc(p.title)}`;
                const r = g.getBoundingClientRect();
                const bx = e && e.clientX !== undefined ? e.clientX : r.right;
                const by = e && e.clientY !== undefined ? e.clientY : r.top;
                tip.style.left = Math.max(8, Math.min(bx + 14, innerWidth - 336)) + "px";
                tip.style.top = (by + 16) + "px";
                tip.classList.add("show");
            };
            g.addEventListener("mousemove", show);
            g.addEventListener("focus", () => show());
            g.addEventListener("mouseleave", () => tip.classList.remove("show"));
            g.addEventListener("blur", () => tip.classList.remove("show"));
            g.addEventListener("click", () => onDot ? onDot(p, i) : window.open(p.url, "_blank", "noopener"));
            g.addEventListener("keydown", e => { if (e.key === "Enter") g.dispatchEvent(new Event("click")); });
        });
    });

    const peakX = padX + busiest * colW + colW / 2;
    const peakY = base - maxN * (tile + gapY) - 8;
    const note = el("text", { x: peakX + 16, y: peakY - 2, class: "peak-note" }, "busiest month");
    if (peakX > W * .7) { note.setAttribute("x", peakX - 16); note.setAttribute("text-anchor", "end"); }

    host.innerHTML = "";
    let api;
    if (chips) {
        const bar = document.createElement("div");
        bar.className = "fig-chips";
        bar.innerHTML = `<button type="button" data-v="all" aria-pressed="true">All <b>${PUBS.length}</b></button>` +
            themes.map(t => `<button type="button" data-v="${t}" aria-pressed="false"><i style="background:var(--c-${t})"></i>${SITE.themes[t].short} <b>${PUBS.filter(p => p.theme === t).length}</b></button>`).join("");
        bar.addEventListener("click", e => {
            const b = e.target.closest("button"); if (!b) return;
            const v = b.dataset.v, cur = bar.querySelector('[aria-pressed="true"]').dataset.v;
            const next = v === cur ? "all" : v;
            api.highlight(next);
            onTheme && onTheme(next);
        });
        host.append(bar);
    }
    host.append(svg);

    // tiles rise in when the figure scrolls into view
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
        svg.classList.add("pre-anim");
        const io = new IntersectionObserver(es => es.forEach(en => {
            if (en.isIntersecting) { svg.classList.add("play"); io.disconnect(); }
        }), { threshold: .25 });
        io.observe(svg);
    }

    api = {
        highlight(theme) {
            $$(".tile", svg).forEach(t => t.classList.toggle("dim", theme !== "all" && t.dataset.theme !== theme));
            $$(".fig-chips button", host).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === theme));
        }
    };
    return api;
}

function legendHTML() {
    const sq = (fill, stroke, dot) => `<svg viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="3.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>${dot ? `<circle cx="8" cy="8" r="2.6" fill="var(--paper)"/>` : ""}</svg>`;
    return `<div class="legend">
      <span>${sq("var(--ink-2)", "var(--ink-2)")} Peer-reviewed</span>
      <span>${sq("color-mix(in srgb, var(--ink-2) 22%, var(--paper-2))", "var(--ink-2)")} Preprint</span>
      <span>${sq("var(--ink-2)", "var(--ink-2)", true)} First author</span>
    </div>`;
}

/* ============================================================
   Fig. 1 (home): project timeline. One bar per project from
   start to finish, paper milestones as diamonds, positions on top.
   ============================================================ */
function renderGantt(host) {
    if (!host) return;
    const now = new Date();
    const nowYM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const all = [...SITE.positions, ...SITE.timeline];
    const first = all.map(r => r.start).sort()[0];
    const [fy, fm] = first.split("-").map(Number);
    const idx = ym => { const [y, m] = ym.split("-").map(Number); return (y - fy) * 12 + (m - fm); };
    const total = idx(nowYM) + 3;                       // a little room after "now"
    const pct = v => (v / total * 100).toFixed(3) + "%";
    const nowPos = (idx(nowYM) + now.getDate() / 31) / total * 100;

    const tip = $(".tip") || Object.assign(document.createElement("div"), { className: "tip" });
    if (!tip.isConnected) document.body.append(tip);
    const showTip = (e, html) => {
        tip.innerHTML = html;
        const r = e.currentTarget.getBoundingClientRect();
        const x = e.clientX !== undefined && e.type !== "focus" ? e.clientX : r.left + r.width / 2;
        const y = e.clientY !== undefined && e.type !== "focus" ? e.clientY : r.bottom;
        tip.style.left = Math.max(8, Math.min(x + 14, innerWidth - 336)) + "px";
        tip.style.top = (y + 16) + "px";
        tip.classList.add("show");
    };
    const hideTip = () => tip.classList.remove("show");
    const span = (s, e) => `${monthName(s)} – ${e ? monthName(e) : "present"}`;

    // year ticks
    let ticks = "";
    for (let y = fy + (fm > 1 ? 1 : 0); ; y++) {
        const v = idx(`${y}-01`); if (v > total) break;
        if (Math.abs(v / total * 100 - nowPos) < 6) continue;   // keep clear of the "Today" label
        ticks += `<span class="g-year" style="left:${pct(v)}">${y}</span>`;
    }
    let grid = "";
    for (let v = 0; v <= total; v++) {
        const m = (fm - 1 + v) % 12;
        if (m % 3 === 0) grid += `<i class="${m === 0 ? "yr" : ""}" style="left:${pct(v)}"></i>`;
    }

    const bar = (r, k, kind) => {
        const s = idx(r.start), e = r.end ? idx(r.end) + 1 : idx(nowYM) + now.getDate() / 31;
        const pubs = (r.papers || []).map(key => ({ key, p: findPub(key) })).filter(o => o.p);
        const color = kind === "pos" ? "var(--ink-3)" : `var(--c-${r.theme})`;
        const ms = pubs.map(({ p }) => {
            const v = idx(p.date) + .5;
            return `<button type="button" class="g-ms ${p.type === "conf" ? "" : "pre"} ${p.first ? "first" : ""}" style="left:${pct(v)}" data-i="${PUBS.indexOf(p)}" aria-label="${esc(p.title)}"></button>`;
        }).join("");
        return `<div class="g-row ${kind}" data-theme="${r.theme || "pos"}" style="--c:${color};--d:${k * 60}ms">
            <div class="g-label"><span>${r.title}</span><small>${span(r.start, r.end)}</small></div>
            <div class="g-track">
              <div class="g-bar ${r.end ? "" : "open"}" style="left:${pct(s)};width:${pct(e - s)}" tabindex="0"
                   data-tip="${esc(`<small>${kind === "pos" ? "Position" : SITE.themes[r.theme].short} · ${span(r.start, r.end)}</small>${r.title}${pubs.length ? `<br><span class="tip-n">${pubs.length} paper${pubs.length > 1 ? "s" : ""}</span>` : r.end ? "" : `<br><span class="tip-n">in progress</span>`}`)}"></div>
              ${ms}
            </div></div>`;
    };

    const rows = [...SITE.timeline].sort((a, b) => a.start.localeCompare(b.start) || (a.end || "9").localeCompare(b.end || "9"));
    const themes = Object.keys(SITE.themes).filter(t => rows.some(r => r.theme === t));
    host.innerHTML = `
      <div class="fig-chips">
        <button type="button" data-v="all" aria-pressed="true">All projects <b>${rows.length}</b></button>
        ${themes.map(t => `<button type="button" data-v="${t}" aria-pressed="false"><i style="background:var(--c-${t})"></i>${SITE.themes[t].short} <b>${rows.filter(r => r.theme === t).length}</b></button>`).join("")}
      </div>
      <div class="gantt">
        <div class="g-head"><div class="g-label"></div><div class="g-track g-axis">${ticks}</div></div>
        <div class="g-body">
          <div class="g-grid"><div></div><div class="g-track">${grid}<b class="g-now" style="left:${nowPos.toFixed(2)}%"><em>Today</em></b></div></div>
          <div class="g-group">Positions</div>
          ${SITE.positions.map((r, k) => bar(r, k, "pos")).join("")}
          <div class="g-group">Projects</div>
          ${rows.map((r, k) => bar(r, k + 3, "proj")).join("")}
        </div>
      </div>`;

    $$(".g-bar", host).forEach(b => {
        const h = e => showTip(e, b.dataset.tip);
        b.addEventListener("mousemove", h); b.addEventListener("focus", h);
        b.addEventListener("mouseleave", hideTip); b.addEventListener("blur", hideTip);
    });
    $$(".g-ms", host).forEach(m => {
        const p = PUBS[+m.dataset.i];
        const h = e => showTip(e, `<small>${p.venue} · ${monthName(p.date)}${p.first ? " · first author" : ""}</small>${esc(p.title)}`);
        m.addEventListener("mousemove", h); m.addEventListener("focus", h);
        m.addEventListener("mouseleave", hideTip); m.addEventListener("blur", hideTip);
        m.addEventListener("click", () => window.open(p.url, "_blank", "noopener"));
    });

    const chips = $(".fig-chips", host);
    chips.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        const cur = chips.querySelector('[aria-pressed="true"]').dataset.v;
        const v = b.dataset.v === cur ? "all" : b.dataset.v;
        $$("button", chips).forEach(x => x.setAttribute("aria-pressed", x.dataset.v === v));
        $$(".g-row.proj", host).forEach(r => r.classList.toggle("dim", v !== "all" && r.dataset.theme !== v));
    });

    const g = $(".gantt", host);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
        g.classList.add("pre-anim");
        const io = new IntersectionObserver(es => es.forEach(en => {
            if (en.isIntersecting) { g.classList.add("play"); io.disconnect(); }
        }), { threshold: .2 });
        io.observe(g);
        setTimeout(() => g.classList.add("play"), 2500);     // fail-safe: never leave the bars hidden
    }
}

function ganttLegendHTML() {
    return `<div class="legend">
      <span><i class="lg-bar"></i> Project duration</span>
      <span><i class="lg-bar open"></i> Ongoing</span>
      <span><i class="lg-ms"></i> Peer-reviewed paper</span>
      <span><i class="lg-ms pre"></i> Preprint</span>
      <span><i class="lg-ms first"></i> First author</span>
    </div>`;
}

/* ============================================================
   Fig. 1 (home): cumulative papers over time, with milestones,
   plus one bar showing the split across research areas.
   Redrawn at the real container width so text never shrinks.
   ============================================================ */
function renderGrowth(host) {
    if (!host || !PUBS.length) return;
    const now = new Date();
    const nowYM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const first = PUBS.map(p => p.date).sort()[0];
    const months = [];
    for (let [y, m] = first.split("-").map(Number); ; m === 12 ? (y++, m = 1) : m++) {
        const ym = `${y}-${String(m).padStart(2, "0")}`; months.push(ym); if (ym >= nowYM) break;
    }
    let run = 0;
    const pts = months.map(ym => { const add = PUBS.filter(p => p.date === ym); run += add.length; return { ym, add, total: run }; });
    const notes = [
        { ym: first, text: "First preprint" },
        { ym: "2026-03", text: "6 papers at IEEE SATC", short: "6 at IEEE SATC" },
        { ym: "2026-04", text: "First-author IEEE paper" },
        { ym: "2026-07", text: "Joined SEAL" }
    ];
    const themes = Object.keys(SITE.themes);
    const tip = $(".tip") || Object.assign(document.createElement("div"), { className: "tip" });
    if (!tip.isConnected) document.body.append(tip);

    host.innerHTML = `<div class="gr-head">
          <div><strong>${PUBS.length}</strong><span>papers &amp; preprints in ${months.length} months</span></div>
        </div>
        <div class="gr-plot"></div>
        <div class="gr-split" aria-label="Papers by research area">
          <div class="gr-bar">${themes.map(t => { const n = PUBS.filter(p => p.theme === t).length; return `<i style="flex:${n};background:var(--c-${t})" title="${SITE.themes[t].short}: ${n}"></i>`; }).join("")}</div>
          <div class="gr-keys">${themes.map(t => `<span><i style="background:var(--c-${t})"></i>${SITE.themes[t].short} <b>${PUBS.filter(p => p.theme === t).length}</b></span>`).join("")}</div>
        </div>`;
    const plot = $(".gr-plot", host);

    const draw = animate => {
        const W = Math.max(280, plot.clientWidth), narrow = W < 560;
        const H = narrow ? 230 : 290, L = 30, R = narrow ? 14 : 24, T = 18, B = 30;
        const maxV = Math.ceil(PUBS.length / 10) * 10;
        const x = i => L + i / (months.length - 1) * (W - L - R);
        const y = v => T + (1 - v / maxV) * (H - T - B);
        const step = pts.map((p, i) => `${i ? `H${x(i).toFixed(1)}` : `M${x(0).toFixed(1)}`}V${y(p.total).toFixed(1)}`).join("");
        const line = `M${x(0)},${y(0)}` + step.slice(step.indexOf("V"));
        const area = `${line}H${x(months.length - 1)}V${y(0)}H${x(0)}Z`;
        let g = "";
        for (let v = 0; v <= maxV; v += 10)
            g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gr-grid"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="gr-ax">${v}</text>`;
        months.forEach((ym, i) => {
            const mm = ym.slice(5);
            if (mm === "01" || i === 0 || (!narrow && (mm === "04" || mm === "07" || mm === "10")))
                g += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="gr-ax${mm === "01" || i === 0 ? " yr" : ""}">${mm === "01" || i === 0 ? monthName(ym) : new Date(ym + "-01T00:00:00").toLocaleString("en", { month: "short" })}</text>`;
        });
        const use = narrow ? notes.filter((_, k) => k !== 2) : notes;
        const marks = use.map(n => {
            const i = months.indexOf(n.ym), p = pts[i], px = x(i), py = y(p.total);
            const left = i > 0;
            const tx = left ? px - 12 : px + 12, ty = py - (left ? 14 : 16);
            return `<circle cx="${px}" cy="${py}" r="5" class="gr-dot"/>
                <text x="${tx}" y="${ty}" text-anchor="${left ? "end" : "start"}" class="gr-note">${narrow && n.short ? n.short : n.text}</text>`;
        }).join("");
        const last = pts.at(-1);
        plot.innerHTML = `<svg class="gr-svg${animate ? " pre-anim" : ""}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"
              aria-label="Cumulative papers over time, reaching ${last.total}">
            <defs><linearGradient id="grFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
            ${g}
            <path d="${area}" class="gr-area" fill="url(#grFill)"/>
            <path d="${line}" class="gr-line" pathLength="1"/>
            <g class="gr-marks">${marks}
              <circle cx="${x(months.length - 1)}" cy="${y(last.total)}" r="6" class="gr-end"/>
            </g>
            <line class="gr-cross" y1="${T}" y2="${H - B}" x1="-10" x2="-10"/>
            <rect class="gr-hit" x="${L}" y="0" width="${W - L - R}" height="${H}" fill="transparent"/>
          </svg>`;
        const svg = $("svg", plot), cross = $(".gr-cross", svg);
        const move = e => {
            const r = svg.getBoundingClientRect();
            const i = Math.max(0, Math.min(months.length - 1, Math.round((e.clientX - r.left - L) / (W - L - R) * (months.length - 1))));
            const p = pts[i];
            cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.style.opacity = 1;
            tip.innerHTML = `<small>${monthName(p.ym)}</small>${p.add.length ? `+${p.add.length} paper${p.add.length > 1 ? "s" : ""}` : "No new papers"} · ${p.total} total` +
                (p.add.length ? `<br><span class="tip-n">${[...new Set(p.add.map(a => a.venue))].join(", ")}</span>` : "");
            tip.style.left = Math.max(8, Math.min(e.clientX + 14, innerWidth - 336)) + "px";
            tip.style.top = (e.clientY + 16) + "px";
            tip.classList.add("show");
        };
        const hit = $(".gr-hit", svg);
        hit.addEventListener("mousemove", move);
        hit.addEventListener("mouseleave", () => { tip.classList.remove("show"); cross.style.opacity = 0; });
        if (animate) {
            const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { svg.classList.add("play"); io.disconnect(); } }), { threshold: .3 });
            io.observe(svg);
            setTimeout(() => svg.classList.add("play"), 2500);
        }
    };
    const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;
    draw(motion);
    let lastW = plot.clientWidth, t;
    addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (plot.clientWidth !== lastW) { lastW = plot.clientWidth; draw(false); } }, 150); });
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

        renderGrowth($("#figA"));

        const news = $("#news");
        news.innerHTML = SITE.news.slice(0, 3).map(([d, t]) => `<li><time datetime="${d}">${monthName(d)}</time><span>${t}</span></li>`).join("");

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

        $("#theme-seg").innerHTML = `<button data-v="all">All</button>` + Object.entries(SITE.themes).map(([k, t]) => `<button data-v="${k}"><i class="sw" style="background:var(--c-${k})"></i>${t.short}</button>`).join("");
        $("#type-seg").innerHTML = [["all", "Any"], ["conf", "Peer-reviewed"], ["pre", "Preprint"], ["first", "First author"]].map(([v, l]) => `<button data-v="${v}">${l}</button>`).join("");
        $("#theme-seg").addEventListener("click", e => { const b = e.target.closest("button"); if (b) e = { target: b }; if (e.target.dataset.v) { state.theme = e.target.dataset.v; draw(); } });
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

    $$(".s-email").forEach(a => { a.href = "mailto:" + SITE.email; if (!a.textContent.trim() && !a.classList.contains("icon-link")) a.textContent = SITE.email; });
    Object.entries(SITE.links).forEach(([k, v]) => $$(".s-" + k).forEach(a => { a.href = v; a.target = "_blank"; a.rel = "noopener"; }));
}

document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    if (pages[page]) pages[page]();
    initChrome();
});
