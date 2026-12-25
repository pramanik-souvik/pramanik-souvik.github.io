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


    /* Research page: one featured method diagram per theme */
    featured: { nlp: "MultiSoc-4D", vlm: "Bengali MemeNet", med: "Hematologic Cell Classification", collab: "Edge-Native Autonomous Manipulation" },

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

    /* §1 on the home page: one tab per paper with an interactive pipeline.
       pipeline = columns of stages, left to right. A stage connects to every
       stage in the next column unless it lists `to`. Facts come from the
       paper abstracts and the project repositories. */
    selected: [
        {
            key: "MultiSoc", short: "MultiSoc-4D", theme: "nlp", label: "arXiv 2026 · first author",
            blurb: "When an LLM has to pick from a fixed label set, the instruction itself pushes it toward safe fallback labels. MultiSoc-4D is a Bengali social media benchmark built to measure that collapse.",
            stats: [["58K+", "comments, 6 platforms"], ["79%", "hateful posts missed by LLMs"], ["75%", "sarcastic posts missed"], ["κ ≈ 0", "agreement on sarcasm"]],
            pipeline: [
                [{ t: "Collect", s: "58K+ comments", d: "Bengali comments gathered from TikTok, Likee, Facebook, Twitter, YouTube and Instagram." }],
                [{ t: "Partition", s: "4 splits + shared 20%", d: "The corpus is split into four partitions, one per LLM annotator. A common 20% validation set is labelled by all of them, so their answers can be compared." }],
                [
                    { t: "ChatGPT", s: "annotator", d: "Each LLM labels its own partition on four dimensions: news category, sentiment, hate speech and sarcasm." },
                    { t: "Gemini", s: "annotator", d: "Each LLM labels its own partition on four dimensions: news category, sentiment, hate speech and sarcasm." },
                    { t: "Claude", s: "annotator", d: "Each LLM labels its own partition on four dimensions: news category, sentiment, hate speech and sarcasm." },
                    { t: "Grok", s: "annotator", d: "Each LLM labels its own partition on four dimensions: news category, sentiment, hate speech and sarcasm." }
                ],
                [{ t: "Diagnose", s: "label collapse", d: "Against a human-calibrated reference, the LLMs lean on fallback labels (Other, Neutral, No). Agreement looks high, but they miss 79% of hateful and 75% of sarcastic comments. Fleiss' κ on sarcasm is about −0.001: an agreement illusion.", hot: true }],
                [{ t: "Benchmark", s: "40+ LLMs", d: "More than 40 LLMs are trained and evaluated on the labels, showing that the annotation bias carries into the models regardless of architecture." }]
            ]
        },
        {
            key: "MemeNet", short: "Bengali MemeNet", theme: "vlm", label: "Preprint 2026 · first author",
            blurb: "Memes carry meaning in the gap between picture and caption, which text-only models miss. BMN reads both and fuses them to classify the sentiment of Bengali memes.",
            stats: [["4,369", "Bengali memes"], ["3", "sentiment classes"], ["31%", "code-mixed captions"], ["2", "fused modalities"]],
            pipeline: [
                [{ id: "in", t: "Meme", s: "image + caption", d: "A meme image and its caption. Captions mix Bangla, English and romanized Bangla." }],
                [
                    { id: "img", t: "ResNet18", s: "image encoder", to: ["pool"], d: "An ImageNet-pretrained ResNet18 extracts visual features from the meme picture." },
                    { id: "txt", t: "BanglaBERT", s: "frozen text encoder", to: ["rnn"], d: "A frozen transformer (BanglaBERT or BERT) encodes the caption into contextual token embeddings." }
                ],
                [
                    { id: "pool", t: "Avg + max pool", s: "→ 128-d", d: "Average- and max-pooled image features are concatenated and projected to a 128-dimensional vector." },
                    { id: "rnn", t: "BiLSTM → BiGRU", s: "→ 128-d", d: "Recurrent layers on top of the text encoder, mean-pooled and projected to a 128-dimensional vector." }
                ],
                [{ t: "Fusion", s: "concat 256-d", d: "The image and text vectors are concatenated, so the classifier sees both at once.", hot: true }],
                [{ t: "Classifier", s: "2 layers", d: "Two fully connected layers with LayerNorm and dropout, trained with class-weighted focal loss and a class-balanced sampler to cope with the rare neutral class." }],
                [{ t: "Sentiment", s: "pos · neu · neg", d: "The predicted sentiment: positive, neutral or negative." }]
            ]
        },
        {
            key: "YOLO Variants", short: "Classroom YOLO", theme: "vlm", label: "IEEE QPAIN 2026 · first author",
            blurb: "Small, subtle and often hidden actions make classroom behavior hard to detect. Four YOLO models are compared, and the strongest, YOLOv12m, is improved further.",
            stats: [["0.916", "test mAP50"], ["0.881", "precision"], ["0.861", "recall"], ["4", "YOLO variants compared"]],
            pipeline: [
                [{ t: "Classroom frame", s: "camera image", d: "A frame from a classroom camera, where several students may be small or partly hidden." }],
                [{ t: "Augmentation", s: "advanced", d: "Advanced data augmentation makes the model more robust to scale, lighting and occlusion." }],
                [{ t: "YOLOv12m", s: "backbone + attention", d: "Chosen after comparing YOLOv9m, YOLOv10m, YOLO11m and YOLOv12m. Attention modules help it focus on small, occluded actions.", hot: true }],
                [{ t: "Multi-scale", s: "feature aggregation", d: "Features from several scales are combined, so both near and far students are detected. The ablation study confirms this helps." }],
                [{ t: "Detection head", s: "tuned", d: "Bounding boxes and class scores, with hyperparameters tuned systematically." }],
                [{ t: "5 behaviors", s: "per student", d: "Raising hands, using phones, bowing heads, bending and turning heads." }]
            ]
        },
        {
            key: "Hematologic", short: "Quantum blood cells", theme: "med", label: "MMAR 2026",
            blurb: "Blood cancer cells differ in subtle ways, and the data is small and unbalanced. A classical ResNet18 hands its features to a variational quantum circuit for 16-way classification.",
            stats: [["85%", "test accuracy (vs 79%)"], ["0.83", "macro-F1 (vs 0.77)"], ["16", "cell types"], ["10", "simulated qubits"]],
            pipeline: [
                [{ t: "Cell image", s: "microscopy", d: "A stained blood-cell microscopy image, one of 16 cell types." }],
                [{ t: "ResNet18", s: "classical backbone", d: "ImageNet-pretrained ResNet18 with early layers frozen. Its features are normalised and projected down to 10 values, one per qubit." }],
                [{ t: "Angle embedding", s: "RY on 10 qubits", q: true, d: "Each of the 10 values sets the rotation angle of one qubit, loading the image features into a quantum state." }],
                [{ t: "Entangling layers", s: "variational ×4", q: true, hot: true, d: "Trainable layers of rotations and entangling gates, simulated with PennyLane and trained end-to-end using adjoint differentiation." }],
                [{ t: "Measure", s: "Z + ZZ → 55", q: true, d: "Single-qubit Z and pairwise ZZ expectation values give 55 features for the classifier." }],
                [{ t: "16 cell types", s: "classifier", d: "A small MLP predicts the cell type. The quantum head helps most on precursor cells (MYB, LYA, ERY)." }]
            ]
        }
    ],

    projects: [
        {
            group: "Research code", title: "Anatomy-informed masking for brain tumor MRI", year: "2026", theme: "med",
            desc: "A five-seed, leakage-checked audit of anatomy-aware SimMIM pretraining for Swin-Tiny, with paired and equivalence tests. It shows how a single-run ablation can overstate a gain that does not hold across seeds.",
            tags: ["PyTorch", "Swin", "SimMIM", "statistics"], url: "https://github.com/pramanik-souvik/Anatomy-Informed-Masking-Brain-Tumor-Classification", img: "assets/projects/brain-mri-pipeline.jpg", fit: "contain", alt: "Pipeline figure: data de-duplication, SimMIM pretraining, fine-tuning and audit stages"
        },
        {
            group: "Research code", title: "Readiness audit of explainable AI in Dhaka", year: "2026", theme: "med",
            desc: "18 readiness indicators applied to an explainable AI model for occupational lung-disease surveillance. Pooled AUC of 0.90 falls to 0.56 within occupations and 0.49 on unseen ones; 5 of 18 criteria are met.",
            tags: ["scikit-learn", "XAI", "public health"], url: "https://github.com/pramanik-souvik/xai-readiness-audit-dhaka", img: "assets/projects/xai-scorecard.jpg", fit: "top", alt: "Readiness scorecard with indicators marked met, partial or not met"
        },
        {
            group: "Research code", title: "Hateful meme detection with VLMs", year: "2026", theme: "vlm",
            desc: "Fine-tuned CLIP, BLIP, FLAVA, SigLIP and ViLT against late-fusion baselines and a small from-scratch VLM, with the energy and emissions of every run logged.",
            tags: ["CLIP", "BLIP", "ViLT", "CodeCarbon"], url: "https://github.com/pramanik-souvik/multimodal-facebook-hateful-meme-detection", cover: "memes"
        },
        {
            group: "Research code", title: "Classroom behavior detection with YOLO", year: "2026", theme: "vlm",
            desc: "Training and evaluation notebooks for four YOLO generations on five student behaviors, the code behind the QPAIN 2026 paper.",
            tags: ["Ultralytics", "YOLOv12", "detection"], url: "https://github.com/pramanik-souvik/classroom-behavior-detection-yolo", cover: "yolo"
        },
        {
            group: "Research code", title: "Quantum transfer learning for bone fractures", year: "2025", theme: "med",
            desc: "Ten CNN backbones paired with a PennyLane variational quantum circuit head for ten-class fracture X-ray classification.",
            tags: ["PennyLane", "PyTorch", "QML"], url: "https://github.com/pramanik-souvik/bone-fracture-detection-using-quantum-machine-learning", img: "assets/projects/bone-fracture-samples.jpg", fit: "cover", alt: "Sample fracture X-rays from the dataset"
        },
        {
            group: "Research code", title: "Bengali sentiment benchmarks", year: "2025", theme: "nlp",
            desc: "SentNoB, Bengali drama comments and movie reviews: TF-IDF baselines against fine-tuned BanglaBERT, XLM-RoBERTa and prompted LLMs.",
            tags: ["BanglaBERT", "XLM-R", "LLMs"], url: "https://github.com/pramanik-souvik/SentNob-Bengali-Sentiment-Analysis", cover: "sentiment"
        },
        {
            group: "Engineering", title: "Multi-threaded HTTP server", year: "2025", theme: "collab",
            desc: "A static file server written from raw POSIX sockets in C++17, with a custom thread pool and path-traversal protection.",
            tags: ["C++17", "sockets", "concurrency"], url: "https://github.com/pramanik-souvik/simple-http-server", cover: "http"
        },
        {
            group: "Engineering", title: "mini-malloc", year: "2025", theme: "collab",
            desc: "malloc, free, calloc and realloc on top of sbrk with a first-fit block list, written to understand what an allocator actually does.",
            tags: ["C", "memory", "systems"], url: "https://github.com/pramanik-souvik/mini-malloc", cover: "malloc"
        },
        {
            group: "Engineering", title: "Glass Mac Suite", year: "2026", theme: "collab",
            desc: "Three small macOS apps: a notch hub, a keyboard launcher and a desktop launcher with focus modes.",
            tags: ["Swift", "AppKit", "macOS"], url: "https://github.com/pramanik-souvik/glass-mac-suite", img: "assets/projects/glass-mac-suite.jpg", fit: "cover", alt: "Core launcher: a circular desktop launcher with a clock and app icons"
        },
        {
            group: "Engineering", title: "README generator", year: "2025", theme: "collab",
            desc: "A browser tool for writing GitHub READMEs with live Markdown preview, badges and a license picker.",
            tags: ["JavaScript", "web"], url: "https://github.com/pramanik-souvik/readme-generator", img: "assets/projects/readme-generator.jpg", fit: "top", alt: "README generator interface with form and live preview"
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
   Fig. 1 (Publications): research map. Three rings: research
   areas, venues inside each area, and one slice per paper.
   Hover for details; click an area to filter, a paper to jump to it.
   ============================================================ */
function renderSunburst(host, { onTheme, onDot } = {}) {
    if (!host || !PUBS.length) return;
    const themes = Object.keys(SITE.themes);
    const venueOf = p => p.type === "pre" ? "Preprints" : p.venue.replace(/^IEEE /, "").replace(/ 20\d\d$/, "");
    const C = 260, R = [[64, 118], [122, 168], [172, 236]];
    const gap = 0.022, total = PUBS.length, sweep = Math.PI * 2 - gap * themes.length;
    const per = sweep / total;
    const pt = (r, a) => [C + r * Math.sin(a), C - r * Math.cos(a)];
    const arc = (r0, r1, a0, a1) => {
        const large = a1 - a0 > Math.PI ? 1 : 0;
        const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1), [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
        return `M${x0},${y0}A${r1},${r1} 0 ${large} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${large} 0 ${x3},${y3}Z`;
    };
    const midText = (r, a0, a1, txt, cls) => {
        const m = (a0 + a1) / 2, [x, y] = pt(r, m);
        let deg = m * 180 / Math.PI;                   // radial text, kept upright
        let rot = deg - 90; if (deg > 180) rot += 180;
        return `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" dominant-baseline="central" class="${cls}">${txt}</text>`;
    };

    let a = 0, k = 0, rings = "", labels = "";
    themes.forEach(t => {
        const list = PUBS.map((p, i) => ({ p, i })).filter(o => o.p.theme === t);
        if (!list.length) return;
        const venues = [...new Set(list.map(o => venueOf(o.p)))]
            .map(v => ({ v, items: list.filter(o => venueOf(o.p) === v).sort((x, y) => x.p.date.localeCompare(y.p.date)) }))
            .sort((x, y) => y.items.length - x.items.length || x.v.localeCompare(y.v));
        const a0 = a, a1 = a + list.length * per;
        rings += `<path d="${arc(R[0][0], R[0][1], a0, a1)}" class="sb-seg sb-theme" data-theme="${t}" style="--c:var(--c-${t});--k:${k++}" tabindex="0"
            data-tip="${esc(`<small>Research area</small><b>${SITE.themes[t].name}</b><span>${list.length} papers · ${list.filter(o => o.p.type === "conf").length} peer-reviewed · ${list.filter(o => o.p.first).length} first-author</span>`)}"/>`;
        { const [x, y] = pt((R[0][0] + R[0][1]) / 2, (a0 + a1) / 2); labels += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" class="sb-tlabel" data-theme="${t}">${list.length}</text>`; }
        let va = a0;
        venues.forEach(({ v, items }) => {
            const vb = va + items.length * per;
            rings += `<path d="${arc(R[1][0], R[1][1], va, vb)}" class="sb-seg sb-venue" data-theme="${t}" style="--c:var(--c-${t});--k:${k++}" tabindex="0"
                data-tip="${esc(`<small>${SITE.themes[t].short}</small><b>${v}</b><span>${items.length} paper${items.length > 1 ? "s" : ""}</span>`)}"/>`;
            if (vb - va > 0.2) labels += midText((R[1][0] + R[1][1]) / 2, va, vb, v.length > 10 ? v.slice(0, 9) + "…" : v, "sb-vlabel");
            items.forEach(({ p, i }, j) => {
                const pa = va + j * per, pb = pa + per;
                rings += `<path d="${arc(R[2][0], R[2][1], pa + .004, pb - .004)}" class="sb-seg sb-paper${p.type === "conf" ? "" : " pre"}" data-theme="${t}" data-i="${i}" style="--c:var(--c-${t});--k:${k++}" tabindex="0" role="link" aria-label="${esc(p.title)}"
                    data-tip="${esc(`<small>${p.venue} · ${monthName(p.date)}${p.first ? " · first author" : ""}</small><b>${p.title}</b><span>Click to jump to this paper</span>`)}"/>`;
                if (p.first) { const [x, y] = pt(R[2][1] + 9, (pa + pb) / 2); rings += `<circle cx="${x}" cy="${y}" r="4" class="sb-first" data-theme="${t}"/>`; }
            });
            va = vb;
        });
        a = a1 + gap;
    });

    const conf = PUBS.filter(p => p.type === "conf").length;
    host.innerHTML = `<div class="sb">
        <svg class="sb-svg" viewBox="0 0 520 520" role="img" aria-label="Research map: ${total} papers by area, venue and paper">
          ${rings}${labels}
          <g class="sb-center"><circle cx="${C}" cy="${C}" r="58" class="sb-hole"/>
            <text x="${C}" y="${C - 6}" text-anchor="middle" class="sb-big">${total}</text>
            <text x="${C}" y="${C + 18}" text-anchor="middle" class="sb-small">papers</text></g>
        </svg>
        <div class="sb-side">
          <div class="sb-info" aria-live="polite"></div>
          <ul class="sb-keys">${themes.map(t => `<li><button type="button" data-theme="${t}"><i style="background:var(--c-${t})"></i>${SITE.themes[t].short}<b>${PUBS.filter(p => p.theme === t).length}</b></button></li>`).join("")}</ul>
          <div class="sb-legend"><span><i class="solid"></i>Peer-reviewed</span><span><i class="light"></i>Preprint</span><span><i class="dot"></i>First author</span></div>
        </div></div>`;

    const info = $(".sb-info", host);
    const idle = () => info.innerHTML = `<small>Research map</small><b>${total} papers, ${conf} peer-reviewed</b><span>Inner ring: research areas. Middle: venues. Outer: one slice per paper. Hover to explore, click an area to filter the list.</span>`;
    idle();
    let current = "all";
    $$(".sb-seg", host).forEach(seg => {
        const show = () => { info.innerHTML = seg.dataset.tip; host.querySelector(".sb").classList.add("hovering"); seg.classList.add("hot"); };
        const hide = () => { idle(); host.querySelector(".sb").classList.remove("hovering"); seg.classList.remove("hot"); };
        seg.addEventListener("mouseenter", show); seg.addEventListener("focus", show);
        seg.addEventListener("mouseleave", hide); seg.addEventListener("blur", hide);
        const act = () => {
            if (seg.dataset.i !== undefined) onDot ? onDot(PUBS[+seg.dataset.i], +seg.dataset.i) : window.open(PUBS[+seg.dataset.i].url, "_blank", "noopener");
            else onTheme && onTheme(seg.dataset.theme);
        };
        seg.addEventListener("click", act);
        seg.addEventListener("keydown", e => { if (e.key === "Enter") act(); });
    });
    $$(".sb-keys button", host).forEach(b => b.addEventListener("click", () => onTheme && onTheme(b.dataset.theme)));

    const svg = $(".sb-svg", host);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
        svg.classList.add("pre-anim");
        const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { svg.classList.add("play"); io.disconnect(); } }), { threshold: .2 });
        io.observe(svg);
        setTimeout(() => svg.classList.add("play"), 2500);
    }
    return {
        highlight(theme) {
            current = theme;
            $$("[data-theme]", svg).forEach(el => el.classList.toggle("dim", theme !== "all" && el.dataset.theme !== theme));
            $$(".sb-keys button", host).forEach(b => b.setAttribute("aria-pressed", b.dataset.theme === theme));
        }
    };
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
   §1 (home): selected work showcase. Tabs, one interactive
   pipeline per paper. The pipeline auto-plays stage by stage;
   clicking a stage pauses it and shows that stage's details.
   ============================================================ */
function renderShowcase(host) {
    if (!host) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, step = 0, timer = null, playing = !reduce;

    host.innerHTML = `
      <div class="sc-tabs" role="tablist">${SITE.selected.map((s, i) => `
        <button type="button" role="tab" data-i="${i}" style="--c:var(--c-${s.theme})"><i></i>${s.short}</button>`).join("")}
      </div>
      <div class="sc-panel" role="tabpanel"></div>`;
    const panel = $(".sc-panel", host);

    const draw = () => {
        const s = SITE.selected[cur], p = findPub(s.key);
        let n = 0;
        const qc = s.pipeline.map((col, c) => col.some(x => x.q) ? c : -1).filter(c => c >= 0);
        const cols = s.pipeline.map((col, c) => `<div class="pp-col${c === qc[0] ? " q-start" : ""}${c === qc.at(-1) ? " q-end" : ""}">${col.map((st, r) => {
            st._k = n++; st._id = st.id || `c${c}r${r}`;
            return `<button type="button" class="pp-node${st.q ? " q" : ""}${st.hot ? " hot" : ""}" data-k="${st._k}" data-id="${st._id}">
                <em>${String(st._k + 1).padStart(2, "0")}</em><b>${st.t}</b><small>${st.s}</small></button>`;
        }).join("")}</div>`).join("");
        const qCols = s.pipeline.map((col, c) => col.some(x => x.q) ? c : -1).filter(c => c >= 0);

        panel.style.setProperty("--c", `var(--c-${s.theme})`);
        panel.innerHTML = `
          <div class="sc-meta"><span><i class="swatch" style="background:var(--c-${s.theme})"></i>${s.label}</span></div>
          <h3 class="sc-title"><a ${ext(p.url)}>${p.title}</a></h3>
          <p class="sc-blurb">${s.blurb}</p>
          <div class="pp-stage">
            <div class="pp-bar"><span>How it works</span>
              <button type="button" class="pp-play" aria-label="Play or pause the walkthrough"></button></div>
            <div class="pp" style="--cols:${s.pipeline.length}">
              <svg class="pp-wires" aria-hidden="true"></svg>
              ${qCols.length ? `<div class="pp-q" data-from="${qCols[0]}" data-to="${qCols.at(-1)}"><span>Quantum circuit</span></div>` : ""}
              ${cols}
            </div>
            <div class="pp-detail" aria-live="polite"></div>
            <div class="pp-progress"><i></i></div>
          </div>
          <div class="sc-stats">${s.stats.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("")}</div>
          <div class="sc-links"><a class="btn primary" ${ext(p.url)}>Read the paper <span class="arr">→</span></a>
            <a class="textlink" href="publications.html">All publications →</a></div>`;
        $$(".sc-tabs button", host).forEach((b, i) => b.setAttribute("aria-selected", i === cur));
        wire();
        $$(".pp-node", panel).forEach(b => b.addEventListener("click", () => { playing = false; go(+b.dataset.k); }));
        $(".pp-play", panel).addEventListener("click", () => { playing = !playing; if (playing && step >= n - 1) step = -1; schedule(); syncPlay(); });
        go(0, true);
    };

    const flat = () => SITE.selected[cur].pipeline.flat();
    const go = (k, first) => {
        const all = flat(); step = k;
        const st = all[k];
        $$(".pp-node", panel).forEach(b => {
            const kk = +b.dataset.k;
            b.classList.toggle("on", kk === k);
            b.classList.toggle("done", kk < k);
        });
        $$(".pp-wires path", panel).forEach(w => w.classList.toggle("live", +w.dataset.to <= k));
        $(".pp-detail", panel).innerHTML = `<em>Step ${String(k + 1).padStart(2, "0")} of ${all.length}</em><b>${st.t}</b> ${st.d}`;
        $(".pp-progress i", panel).style.width = ((k + 1) / all.length * 100) + "%";
        syncPlay(); schedule(first);
    };
    const syncPlay = () => { const b = $(".pp-play", panel); if (b) { b.classList.toggle("paused", !playing); b.innerHTML = playing ? "❚❚ Pause" : "▶ Play"; } };
    const schedule = first => {
        clearTimeout(timer);
        if (!playing) return;
        timer = setTimeout(() => {
            const len = flat().length;
            if (step + 1 < len) go(step + 1);
            else { playing = false; syncPlay(); }
        }, first ? 1800 : 2600);
    };

    // connectors between stages, recomputed from real positions
    const wire = () => {
        const pp = $(".pp", panel), svg = $(".pp-wires", panel);
        if (!pp || !pp.offsetWidth) return;
        const s = SITE.selected[cur], box = pp.getBoundingClientRect();
        const vertical = getComputedStyle(pp).flexDirection === "column";
        const pos = id => { const r = $(`.pp-node[data-id="${id}"]`, pp).getBoundingClientRect(); return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, cx: r.left - box.left + r.width / 2, cy: r.top - box.top + r.height / 2 }; };
        let paths = "";
        s.pipeline.forEach((col, c) => {
            const next = s.pipeline[c + 1]; if (!next) return;
            col.forEach(a => {
                const targets = a.to ? next.filter(b => a.to.includes(b._id)) : next;
                targets.forEach(b => {
                    const A = pos(a._id), B = pos(b._id);
                    let d;
                    if (vertical) { const m = (A.b + B.t) / 2; d = `M${A.cx},${A.b} C${A.cx},${m} ${B.cx},${m} ${B.cx},${B.t}`; }
                    else { const m = (A.r + B.l) / 2; d = `M${A.r},${A.cy} C${m},${A.cy} ${m},${B.cy} ${B.l},${B.cy}`; }
                    paths += `<path d="${d}" data-to="${b._k}"/>`;
                });
            });
        });
        svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
        svg.setAttribute("width", box.width); svg.setAttribute("height", box.height);
        svg.innerHTML = paths;
        const q = $(".pp-q", pp);
        if (q) {
            const colsEl = $$(".pp-col", pp), f = colsEl[+q.dataset.from].getBoundingClientRect(), t = colsEl[+q.dataset.to].getBoundingClientRect();
            Object.assign(q.style, vertical
                ? { left: "-8px", right: "-8px", top: (f.top - box.top - 22) + "px", height: (t.bottom - f.top + 30) + "px", width: "auto" }
                : { top: "-26px", bottom: "4px", left: (f.left - box.left - 10) + "px", width: (t.right - f.left + 20) + "px", height: "auto" });
        }
        $$(".pp-wires path", panel).forEach(w => w.classList.toggle("live", +w.dataset.to <= step));
    };

    $(".sc-tabs", host).addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b || +b.dataset.i === cur) return;
        cur = +b.dataset.i; playing = !reduce; draw();
    });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(wire, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(wire);

    // start the walkthrough only once the showcase is on screen
    playing = false; draw();
    if (!reduce && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { playing = true; syncPlay(); schedule(true); io.disconnect(); } }), { threshold: .35 });
        io.observe(host);
    }
}

/* ============================================================
   Method diagrams (Publications, Research). Data in diagrams.js.
   ============================================================ */
const DIAGRAMS = window.DIAGRAMS || [];
const diagramFor = p => DIAGRAMS.find(d => p.title.includes(d.key));
function diagramHTML(d, theme) {
    const node = ([t, s], k) => `<div class="dg-node" style="--k:${k}"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</div>`;
    let k = 0;
    const steps = d.steps.map(st => st.par
        ? `<div class="dg-par">${st.par.map(x => node(x, k++)).join("")}</div>`
        : node(st, k++)).join(`<span class="dg-arrow" aria-hidden="true"></span>`);
    return `<div class="dg" style="--c:var(--c-${theme})"><div class="dg-flow">${steps}</div>
        <p class="dg-result"><em>Key result</em>${d.result}</p></div>`;
}

/* Drawn covers for projects without a real figure. Inline SVG so they
   follow the site colours and dark mode. */
function coverSVG(kind, theme) {
    const c = `var(--c-${theme})`, ink = "var(--ink)", mute = "var(--ink-3)", line = "var(--rule)", card = "var(--paper)";
    const wrap = body => `<svg class="cover-svg" viewBox="0 0 400 230" role="img" aria-hidden="true">${body}</svg>`;
    if (kind === "memes") return wrap(`
        <g transform="translate(34 40)"><rect width="104" height="74" rx="8" fill="${card}" stroke="${line}"/><path d="M10 62l24-26 18 18 14-12 28 20z" fill="${c}" opacity=".35"/><circle cx="76" cy="20" r="8" fill="${c}" opacity=".5"/><rect x="10" y="80" width="84" height="6" rx="3" fill="${mute}" opacity=".5"/><rect x="10" y="92" width="58" height="6" rx="3" fill="${mute}" opacity=".35"/></g>
        <g transform="translate(34 150)"><rect width="104" height="40" rx="8" fill="${card}" stroke="${line}"/><rect x="10" y="12" width="70" height="6" rx="3" fill="${mute}" opacity=".5"/><rect x="10" y="24" width="48" height="6" rx="3" fill="${mute}" opacity=".35"/></g>
        <path d="M146 78 C180 78 180 112 206 112 M146 170 C180 170 180 120 206 120" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 5"/>
        <circle cx="226" cy="116" r="22" fill="${c}"/><text x="226" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="${card}">VLM</text>
        <path d="M250 104 L286 78 M250 128 L286 152" stroke="${c}" stroke-width="2"/>
        <rect x="290" y="62" width="88" height="30" rx="15" fill="${card}" stroke="${c}"/><text x="334" y="81" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}">hateful</text>
        <rect x="290" y="138" width="88" height="30" rx="15" fill="${c}"/><text x="334" y="157" text-anchor="middle" font-size="11" font-weight="600" fill="${card}">not hateful</text>
        <g transform="translate(300 192)"><path d="M0 14 C0 2 12 -2 22 0 C22 10 16 18 4 18 Z" fill="var(--c-med)" opacity=".8"/><text x="30" y="14" font-size="10" fill="${mute}">CO₂ logged</text></g>`);
    if (kind === "yolo") {
        let g = "";
        const boxes = { "0,1": "hand", "1,3": "phone", "2,0": "turning", "1,0": "" };
        for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) {
            const x = 52 + q * 82, y = 46 + r * 58;
            g += `<circle cx="${x + 26}" cy="${y + 8}" r="9" fill="${mute}" opacity=".55"/><rect x="${x + 6}" y="${y + 20}" width="40" height="14" rx="4" fill="${mute}" opacity=".35"/><rect x="${x - 4}" y="${y + 34}" width="60" height="6" rx="2" fill="${line}"/>`;
            const lab = boxes[`${r},${q}`];
            if (lab) g += `<rect x="${x - 2}" y="${y - 6}" width="56" height="44" rx="3" fill="none" stroke="${c}" stroke-width="2"/><rect x="${x - 2}" y="${y - 18}" width="${lab.length * 6.4 + 10}" height="13" fill="${c}"/><text x="${x + 3}" y="${y - 8}" font-size="9" font-weight="700" fill="${card}">${lab}</text>`;
        }
        return wrap(`<rect x="130" y="14" width="140" height="8" rx="4" fill="${line}"/>${g}`);
    }
    if (kind === "sentiment") return wrap(`
        <g font-size="15" font-weight="600" fill="${ink}">
          <rect x="30" y="34" width="150" height="44" rx="14" fill="${card}" stroke="${line}"/><text x="48" y="62">দারুণ নাটক!</text>
          <rect x="60" y="94" width="150" height="44" rx="14" fill="${card}" stroke="${line}"/><text x="78" y="122">একদম ভালো না</text>
          <rect x="30" y="154" width="150" height="44" rx="14" fill="${card}" stroke="${line}"/><text x="48" y="182">মোটামুটি লাগলো</text></g>
        <path d="M222 116 h26" stroke="${c}" stroke-width="2" stroke-dasharray="4 5"/>
        <g font-size="11" fill="${mute}">
          <text x="262" y="74">positive</text><rect x="262" y="80" width="110" height="12" rx="6" fill="${line}"/><rect x="262" y="80" width="84" height="12" rx="6" fill="${c}"/>
          <text x="262" y="122">negative</text><rect x="262" y="128" width="110" height="12" rx="6" fill="${line}"/><rect x="262" y="128" width="52" height="12" rx="6" fill="${c}" opacity=".7"/>
          <text x="262" y="170">neutral</text><rect x="262" y="176" width="110" height="12" rx="6" fill="${line}"/><rect x="262" y="176" width="26" height="12" rx="6" fill="${c}" opacity=".45"/></g>`);
    if (kind === "http") return wrap(`
        <rect x="26" y="26" width="220" height="178" rx="10" fill="#1B1A17" stroke="${line}"/><circle cx="42" cy="42" r="4" fill="#E4835F"/><circle cx="56" cy="42" r="4" fill="#E8C35F"/><circle cx="70" cy="42" r="4" fill="#8DBE78"/>
        <g font-family="ui-monospace, Menlo, monospace" font-size="10.5" fill="#EDE8DC">
          <text x="40" y="72" opacity=".6">$ ./server --port 8080</text>
          <text x="40" y="94">GET /index.html  <tspan fill="#8DBE78">200</tspan></text>
          <text x="40" y="112">GET /style.css   <tspan fill="#8DBE78">200</tspan></text>
          <text x="40" y="130">GET /app.js      <tspan fill="#8DBE78">200</tspan></text>
          <text x="40" y="148">GET /../etc/pass <tspan fill="#E4835F">403</tspan></text>
          <text x="40" y="166">GET /logo.png    <tspan fill="#8DBE78">200</tspan></text></g>
        <g font-size="10" fill="${mute}"><text x="270" y="44">thread pool</text>
          ${[0, 1, 2, 3].map(i => `<rect x="270" y="${56 + i * 36}" width="104" height="24" rx="6" fill="${card}" stroke="${line}"/><rect x="270" y="${56 + i * 36}" width="${[80, 46, 98, 30][i]}" height="24" rx="6" fill="${c}" opacity="${.35 + i * .12}"/><text x="278" y="${72 + i * 36}" fill="${ink}" font-weight="600">worker ${i + 1}</text>`).join("")}</g>`);
    if (kind === "malloc") {
        const blocks = [[64, 1], [32, 0], [48, 1], [80, 0], [40, 1], [56, 0]];
        let x = 28, g = "", free = [];
        blocks.forEach(([w, used]) => { g += `<rect x="${x}" y="96" width="${w}" height="44" rx="4" fill="${used ? c : card}" stroke="${used ? c : mute}" ${used ? "" : `stroke-dasharray="4 3"`}/>`; if (!used) free.push(x + w / 2); x += w + 6; });
        const arcs = free.slice(0, -1).map((fx, i) => `<path d="M${fx} 92 C${fx} 58 ${free[i + 1]} 58 ${free[i + 1]} 92" fill="none" stroke="${mute}" stroke-width="1.5" marker-end="url(#ah)"/>`).join("");
        return wrap(`<defs><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="${mute}"/></marker></defs>
          <text x="28" y="40" font-size="11" fill="${mute}">heap (sbrk)</text>${arcs}${g}
          <text x="${free[0] - 10}" y="58" font-size="10" fill="${mute}">free list</text>
          <g font-family="ui-monospace, Menlo, monospace" font-size="11" fill="${ink}"><text x="28" y="176">p = malloc(64);</text><text x="28" y="194">free(q);  /* first fit */</text></g>`);
    }
    return "";
}

/* ============================================================
   Page renderers
   ============================================================ */
const refItem = p => `<li><span class="v">${p.venue}</span><span><a ${ext(p.url)}>${p.title}</a>${p.first ? `<span class="first">first author</span>` : ""}${diagramFor(p) ? ` <a class="dg-link" href="publications.html#p${PUBS.indexOf(p)}">diagram →</a>` : ""}</span></li>`;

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

        renderShowcase($("#selected"));
    },

    research() {
        Object.keys(SITE.themes).forEach(t => {
            const host = $(`#refs-${t}`);
            if (!host) return;
            const list = PUBS.filter(p => p.theme === t);
            host.innerHTML = list.map(p => refItem(p)).join("");
            const feat = SITE.featured && SITE.featured[t] && findPub(SITE.featured[t]);
            if (feat && diagramFor(feat)) {
                const fig = document.createElement("figure");
                fig.className = "feat";
                fig.innerHTML = `<figcaption><span>Featured method</span><a href="publications.html#p${PUBS.indexOf(feat)}">${feat.title}</a></figcaption>${diagramHTML(diagramFor(feat), t)}`;
                const sub = host.previousElementSibling;
                host.parentElement.insertBefore(fig, sub && sub.classList.contains("subhead") ? sub : host);
            }
            const c = $(`#count-${t}`);
            if (c) c.textContent = `${list.length} papers · ${list.filter(p => p.type === "conf").length} peer-reviewed`;
            const tc = $(`#toc-${t}`);
            if (tc) tc.textContent = `${list.length} papers`;
        });
        const ev = $("#refs-eval");
        if (ev) ev.innerHTML = PUBS.filter(p => p.evaluation).map(p => refItem(p)).join("");
    },

    publications() {
        // Structured data so search engines can list each paper (built from pubs.js, so it never goes stale)
        const ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.textContent = JSON.stringify({
            "@context": "https://schema.org", "@type": "ItemList", "name": "Publications by Souvik Pramanik",
            "itemListElement": PUBS.map((p, i) => ({
                "@type": "ListItem", "position": i + 1,
                "item": {
                    "@type": "ScholarlyArticle", "headline": p.title, "name": p.title, "url": p.url,
                    "datePublished": p.date, "isPartOf": { "@type": p.type === "conf" ? "PublicationEvent" : "Periodical", "name": p.venueFull },
                    "author": p.bibAuthors.map(a => ({ "@type": "Person", "name": a })),
                    ...(p.doi ? { "sameAs": "https://doi.org/" + p.doi } : {})
                }
            }))
        });
        document.head.append(ld);
        const state = { theme: "all", type: "all", q: "" };
        let fig;
        const list = $("#publist");

        const openDg = new Set();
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
                      ${diagramFor(p) ? `<button type="button" class="dg-btn" data-dg="${i}" aria-expanded="false">How it works</button>` : ""}
                    </div>
                    <div class="dg-host" id="dg${i}" hidden></div>
                  </div></li>`;
            });
            list.innerHTML = html ? html + "</ol>" : `<p class="count" style="margin-top:20px">Nothing matches. Try clearing the search.</p>`;
            openDg.forEach(i => toggleDiagram(i, true));
            fig && fig.highlight(state.theme);
            $$("#theme-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === state.theme));
            $$("#type-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === state.type));
        };

        $("#theme-seg").innerHTML = `<button data-v="all">All</button>` + Object.entries(SITE.themes).map(([k, t]) => `<button data-v="${k}"><i class="sw" style="background:var(--c-${k})"></i>${t.short}</button>`).join("");
        $("#type-seg").innerHTML = [["all", "Any"], ["conf", "Peer-reviewed"], ["pre", "Preprint"], ["first", "First author"]].map(([v, l]) => `<button data-v="${v}">${l}</button>`).join("");
        $("#theme-seg").addEventListener("click", e => { const b = e.target.closest("button"); if (b) e = { target: b }; if (e.target.dataset.v) { state.theme = e.target.dataset.v; draw(); } });
        $("#type-seg").addEventListener("click", e => { if (e.target.dataset.v) { state.type = e.target.dataset.v; draw(); } });
        $("#search").addEventListener("input", e => { state.q = e.target.value; draw(); });
        list.addEventListener("click", e => {
            const b = e.target.closest("[data-bib]"); if (b) copyBib(PUBS[+b.dataset.bib]);
            const d = e.target.closest("[data-dg]"); if (d) toggleDiagram(+d.dataset.dg);
        });
        const toggleDiagram = (i, force) => {
            const host = $(`#dg${i}`), btn = $(`[data-dg="${i}"]`); if (!host || !btn) return;
            const open = force ?? host.hidden;
            open ? openDg.add(i) : openDg.delete(i);
            if (open && !host.innerHTML) host.innerHTML = diagramHTML(diagramFor(PUBS[i]), PUBS[i].theme);
            host.hidden = !open; btn.setAttribute("aria-expanded", open);
        };
        $("#dg-all").addEventListener("click", e => {
            const open = e.target.getAttribute("aria-pressed") !== "true";
            e.target.setAttribute("aria-pressed", open); e.target.textContent = open ? "Hide all diagrams" : "Show all diagrams";
            PUBS.forEach((p, i) => toggleDiagram(i, open));
        });

        fig = renderSunburst($("#fig1"), {
            onTheme: t => { state.theme = state.theme === t ? "all" : t; draw(); },
            onDot: (p, i) => {
                state.theme = "all"; state.type = "all"; state.q = ""; $("#search").value = ""; draw();
                toggleDiagram(i, true);
                const row = $(`#p${i}`);
                row.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
                row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
            }
        });
        const h = location.hash.slice(1);
        if (SITE.themes[h]) state.theme = h;
        draw();
        const m = h.match(/^p(\d+)$/);
        if (m) { toggleDiagram(+m[1], true); setTimeout(() => { const row = $(`#p${m[1]}`); if (row) { row.scrollIntoView({ block: "center" }); row.classList.add("flash"); } }, 60); }
    },

    projects() {
        const groups = [...new Set(SITE.projects.map(p => p.group))];
        const media = p => p.img
            ? `<img src="${p.img}" alt="${p.alt || ""}" loading="lazy" class="fit-${p.fit || "cover"}">`
            : coverSVG(p.cover, p.theme);
        $("#projects").innerHTML = groups.map((g, gi) => `
          <section class="block rise" id="${g === "Engineering" ? "engineering" : "research-code"}">
            <div class="mlabel"><h2 class="mh"><span class="num">§${gi + 1}</span>${g}</h2>
              <div class="mnote">${g === "Engineering" ? "Things I build to understand how systems work underneath." : "Code behind papers and audits. Each repository has a README with results and how to run it."}</div></div>
            <div><div class="pcards">${SITE.projects.filter(p => p.group === g).map(p => `
              <article class="pcard" style="--c:var(--c-${p.theme})">
                <div class="pcard-media">${media(p)}</div>
                <div class="pcard-body">
                  <div class="meta"><span>${g === "Engineering" ? "" : `<i class="swatch" style="background:var(--c-${p.theme})"></i>${SITE.themes[p.theme].short} · `}${p.year}</span><span class="gh">GitHub ↗</span></div>
                  <h3><a ${ext(p.url)}>${p.title}</a></h3>
                  <p>${p.desc}</p>
                  <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
                </div>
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
