const TOPICS = [
  {id:1,t:"Dalton's Atomic Theory",d:"Matter is made of very small particles called atoms.",e:"Water forms as H2O.",tr:"Atoms have e-, p+, n0. Isotopes (Cl-35, Cl-37) differ in mass; isobars share mass number."},
  {id:2,t:"Law of Conservation of Mass",d:"Mass is neither created nor destroyed in a chemical reaction.",e:"4 g H2 + 32 g O2 = 36 g H2O.",tr:"Burning candle loses mass because gases escape. Not for nuclear reactions."},
  {id:3,t:"Law of Definite Proportions",d:"A pure compound always has the same elements in the same mass ratio.",e:"In H2O, H:O = 1:8 by mass.",tr:"Isotopes change it (D2O gives 1:4); non-stoichiometric Fe0.95O."},
  {id:4,t:"Law of Multiple Proportions",d:"Masses of one element joining a fixed mass of another form simple whole-number ratios.",e:"12 g C with 16 g O (CO) and 32 g O (CO2) -> 1:2.",tr:"Requires at least two different compounds."},
  {id:5,t:"Gay-Lussac's Law",d:"Gases react in simple volume ratios at the same T and P.",e:"2 L H2 + 1 L O2 -> 2 L water vapour.",tr:"Only for gases; total volume need not stay constant."},
  {id:6,t:"Avogadro's Law",d:"Equal volumes of all gases at same T and P have equal molecules.",e:"1 L H2 and 1 L CO2 have equal molecules.",tr:"Real gases deviate at high P and low T."},
  {id:7,t:"Relative Atomic Mass",d:"Compares atomic mass with 1/12 of a C-12 atom.",e:"Oxygen is ~16 times 1 u.",tr:"Dimensionless (no unit)."},
  {id:8,t:"Average Atomic Mass",d:"Weighted average of natural isotopes: sum(mass * %) / 100.",e:"Cl: (35*75 + 37*25)/100 = 35.5 u.",tr:"No single Cl atom has mass 35.5 u."},
  {id:9,t:"Gram Atomic Mass",d:"Atomic mass in grams = mass of 1 mole of atoms.",e:"O atom = 16 g/mol.",tr:"O atoms: 16 g/mol vs O2 molecules: 32 g/mol."},
  {id:10,t:"Formula Mass",d:"Sum of atomic masses in a formula unit (ionic compounds).",e:"NaCl = 23 + 35.5 = 58.5 u.",tr:"Solid NaCl is an ion lattice, not separate molecules."},
  {id:11,t:"Mole Concept",d:"1 mole = 6.022 x 10^23 particles.",e:"1 mol H2O = 18 g = 6.022 x 10^23 molecules.",tr:"Always name the particle: atoms, molecules, or ions."},
  {id:12,t:"Methods to Calculate Moles",d:"n = m/M = N/NA = V/Vm = M * V(L).",e:"36 g H2O = 2 mol.",tr:"22.4 L at 273 K, 1 atm vs 22.7 L at 273 K, 1 bar."},
  {id:13,t:"Empirical & Molecular Formula",d:"Empirical = simplest ratio; Molecular = n * Empirical.",e:"Glucose: CH2O vs C6H12O6 (n=6).",tr:"Never round 1:1.5 — multiply by 2."},
  {id:14,t:"Limiting Reagent",d:"Reactant that finishes first (smallest moles/coeff).",e:"2H2+O2 with 5 H2, 2 O2 -> O2 limiting.",tr:"Smaller mass is not always limiting."},
  {id:15,t:"Percentage Yield",d:"(actual yield / theoretical yield) * 100.",e:"54 g / 72 g = 75%.",tr:">100% means wet/impure product or error."},
  {id:16,t:"Concentration of Solutions",d:"Amount of solute in a given amount of solution or solvent.",e:"Salt water: salt solute, water solvent.",tr:"Check whether formula uses solution or solvent."},
  {id:17,t:"Percentage (w/w, w/V, V/V)",d:"Amount of solute in 100 parts of solution.",e:"5 g salt in 100 g soln = 5% w/w.",tr:"Volumes aren't always additive."},
  {id:18,t:"Mole Fraction",d:"Moles of one component divided by total moles.",e:"1 mol alcohol + 4 mol water -> 0.2 & 0.8.",tr:"No unit; sum of all fractions = 1."},
  {id:19,t:"Molarity (M)",d:"Moles of solute per 1 L of solution (M1V1 = M2V2).",e:"40 g NaOH in 1 L = 1 M.",tr:"Changes with temperature (volume changes)."},
  {id:20,t:"Molality (m)",d:"Moles of solute per 1 kg of solvent.",e:"1 mol NaOH in 1 kg water = 1 m.",tr:"Independent of temperature; uses solvent mass."},
  {id:21,t:"Parts Per Million (ppm)",d:"(mass solute / mass solution) * 10^6.",e:"~1 mg/L in dilute water.",tr:"For gases, ppm is usually by volume."},
  {id:22,t:"Parts Per Billion (ppb)",d:"(mass solute / mass solution) * 10^9.",e:"Lead/arsenic in water.",tr:"1 ppm = 1000 ppb (10^9 vs 10^6)."},
  {id:23,t:"Formality (F)",d:"Gram formula masses of solute in 1 L of solution.",e:"58.5 g NaCl in 1 L = 1 F.",tr:"Used for ionic solids; depends on T."},
  {id:24,t:"Strength",d:"Grams of solute per 1 L of solution = M * molar mass.",e:"2 M NaOH = 80 g/L.",tr:"Per litre of solution, not solvent."},
  {id:25,t:"POAC",d:"Atoms of each element are conserved before and after reaction.",e:"KClO3 -> O2: 3*n(KClO3) = 2*n(O2).",tr:"Count every product containing that element."}
];

const MCQS = [
  {id:1,l:"Easy",q:"Who gave the first modern atomic theory?",o:["Avogadro","Gay-Lussac","Proust","Dalton"],a:[3],s:"John Dalton proposed it."},
  {id:2,l:"Easy",q:"4 g H2 reacts completely with 32 g O2. Mass of water formed is",o:["18 g","36 g","28 g","34 g"],a:[1],s:"Mass is conserved: 4 + 32 = 36 g."},
  {id:3,l:"Easy",q:"Number of moles in 44 g CO2 is",o:["1","0.5","2","44"],a:[0],s:"Molar mass of CO2 is 44 g/mol."},
  {id:4,l:"Easy",q:"Number of molecules in 0.5 mol gas is",o:["6.022e23","1.204e24","3.011e23","1.5e23"],a:[2],s:"0.5 x 6.022e23 = 3.011e23."},
  {id:5,l:"Easy",q:"Empirical formula of C6H12O6 is",o:["C2H4O2","CH2O","CHO","C6H12O6"],a:[1],s:"Divide subscripts by 6 -> CH2O."},
  {id:6,l:"Easy",q:"Which does NOT change with temperature?",o:["Molarity","Formality","Molality","Strength"],a:[2],s:"Molality uses solvent mass only."},
  {id:7,l:"Medium",q:"Boron has 20% B-10 and 80% B-11. Average atomic mass is",o:["10.2 u","10.5 u","11.2 u","10.8 u"],a:[3],s:"0.2*10 + 0.8*11 = 10.8 u."},
  {id:8,l:"Medium",q:"Volume of 8 g O2 at 273 K, 1 atm is",o:["5.6 L","11.2 L","2.8 L","22.4 L"],a:[0],s:"0.25 mol x 22.4 L = 5.6 L."},
  {id:9,l:"Medium",q:"4 g NaOH in 250 mL solution. Molarity is",o:["0.1 M","0.4 M","0.25 M","1.6 M"],a:[1],s:"0.1 mol / 0.25 L = 0.4 M."},
  {id:10,l:"Medium",q:"2 mol N2 + 3 mol H2 -> max moles of NH3 formed",o:["4","3","2","5"],a:[2],s:"H2 is limiting: 3 x 2/3 = 2 mol."},
  {id:11,l:"Hard",q:"49% (w/w) H2SO4, density 1.25 g/mL. Molarity is",o:["5.00 M","6.25 M","4.00 M","12.5 M"],a:[1],s:"0.49 x 1250 / 98 = 6.25 M."},
  {id:12,l:"Hard",q:"Molarity of pure water (1 g/mL) is about",o:["18 M","1 M","55.56 M","100 M"],a:[2],s:"1000 / 18 = 55.56 M."},
  {id:13,l:"Extra Hard",q:"Mole fraction of solute in aqueous soln is 0.2. Molality is",o:["11.11 m","13.89 m","0.25 m","2.78 m"],a:[1],s:"0.2 / (0.8 x 0.018 kg) = 13.89 m."},
  {id:14,l:"Extra Hard",q:"64 g S -> SO2 (80%) -> SO3 (90%) -> H2SO4 (100%). Mass of acid",o:["141.12 g","196 g","156.8 g","176.4 g"],a:[0],s:"2 x 0.8 x 0.9 x 98 = 141.12 g."},
  {id:15,l:"JEE Main",q:"Density of 3 M NaCl is 1.25 g/mL. Molality is about",o:["3.00 m","2.40 m","3.75 m","2.79 m"],a:[3],s:"Water = 1074.5 g -> 3 / 1.0745 = 2.79 m."},
  {id:16,l:"JEE Main",q:"0.001 M CaSO4 hardness as ppm of CaCO3 is",o:["136 ppm","10 ppm","100 ppm","1000 ppm"],a:[2],s:"0.001 x 100 g/L = 100 ppm."},
  {id:17,l:"JEE Advanced",type:"multi",q:"[One or more correct] Independent of temperature:",o:["Molality","Mole fraction","Mass %","Molarity"],a:[0,1,2],s:"Only molarity uses volume."},
  {id:18,l:"JEE Advanced",type:"num",q:"[Numerical] Max mass (g) of HNO3 from 170 g NH3 (Ostwald, NO recycled):",num:630,tol:1,s:"POAC on N: 10 mol -> 630 g."},
  {id:19,l:"Bonus",q:"An oleum sample is labelled 109%. Mass % of free SO3 is",o:["9%","60%","20%","40%"],a:[3],s:"9 g H2O = 0.5 mol needs 40 g SO3 (40%)."},
  {id:20,l:"Bonus",q:"23.2 g FeO + Fe2O3 oxidized gives 24.0 g Fe2O3. Ratio FeO:Fe2O3",o:["2:1","1:2","1:1","3:1"],a:[2],s:"0.1 mol FeO : 0.1 mol Fe2O3 = 1:1."}
];

const LVL_CLASS = {
  "Easy":"lvl-easy","Medium":"lvl-medium","Hard":"lvl-hard",
  "Extra Hard":"lvl-extra-hard","JEE Main":"lvl-jee-main",
  "JEE Advanced":"lvl-jee-advanced","Bonus":"lvl-bonus"
};

const KEY = "anurag06_state_v2";
let st = JSON.parse(localStorage.getItem(KEY) || '{"chk":{},"qd":{},"qs":{}}');
const save = () => { localStorage.setItem(KEY, JSON.stringify(st)); syncStats(); };

function syncStats() {
  const done = TOPICS.filter(x => st.chk["t"+x.id]).length;
  const ok = Object.values(st.qs).filter(Boolean).length;
  const pct = Math.round((done / TOPICS.length) * 100);
  document.getElementById("sTopics").textContent = `${done}/25`;
  document.getElementById("sQuiz").textContent = `${ok}/${MCQS.length}`;
  document.getElementById("sPct").textContent = `${pct}%`;
  document.getElementById("qBadge").textContent = `Score: ${ok}/${MCQS.length}`;
  document.getElementById("chkBar").style.width = `${pct}%`;
  document.getElementById("chkText").textContent = `${done} of 25 topics completed (${pct}%)`;
}

function switchTab(id) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === id));
  document.querySelectorAll("main > section").forEach(s => s.hidden = s.id !== "tab-" + id);
}
document.querySelectorAll(".tab-btn").forEach(b => b.onclick = () => switchTab(b.dataset.tab));

function openTopic3D(id) {
  activeTopicId = id;
  switchTab("lab");
  renderTopicPills();
  if (window.rebuild3D) window.rebuild3D();
  window.scrollTo({ top: 180, behavior: "smooth" });
}

function renderNotes(q = "") {
  const s = q.toLowerCase();
  document.getElementById("notesGrid").innerHTML = TOPICS.filter(x => !s || `${x.t} ${x.d} ${x.tr}`.toLowerCase().includes(s)).map(x => {
    const done = !!st.chk["t"+x.id];
    return `<div class="topic ${done?"done":""}">
      <div class="row" style="justify-content:space-between;margin:0;gap:6px;">
        <h3>${x.id}. ${x.t}</h3>
        <div class="row" style="margin:0;gap:5px;">
          <button class="tag view3d" onclick="openTopic3D(${x.id})">3D</button>
          <button class="tag ${done?"good":""}" onclick="toggleChk('t${x.id}')">${done?"Done":"Mark"}</button>
        </div>
      </div>
      <div class="def">${x.d}</div>
      <div class="mini"><b>Example:</b> ${x.e}</div>
      <div class="mini" style="color:#fde68a;"><b>Trap:</b> ${x.tr}</div>
    </div>`;
  }).join("");
}
document.getElementById("noteSearch").oninput = e => renderNotes(e.target.value);

function toggleChk(k) { st.chk[k] = !st.chk[k]; save(); renderChk(); renderNotes(document.getElementById("noteSearch").value); }
function resetChk() { st.chk = {}; save(); renderChk(); renderNotes(); }
function renderChk() {
  document.getElementById("chkList").innerHTML = TOPICS.map(x => {
    const k = "t"+x.id, c = !!st.chk[k];
    return `<label class="check ${c?"checked":""}"><input type="checkbox" ${c?"checked":""} onchange="toggleChk('${k}')" /><span>${x.id}. ${x.t}</span></label>`;
  }).join("");
}

let deck = [...TOPICS], fi = 0;
function renderFc() {
  const x = deck[fi];
  document.getElementById("fc").classList.remove("flipped");
  document.getElementById("fcNum").textContent = `Topic ${x.id} · ${fi+1}/${deck.length}`;
  document.getElementById("fcFront").textContent = x.t;
  document.getElementById("fcDef").textContent = x.d;
  document.getElementById("fcTrap").textContent = "Trap: " + x.tr;
}
function moveFc(d) { fi = (fi + d + deck.length) % deck.length; renderFc(); }
function shuffleFc() { deck.sort(() => Math.random() - 0.5); fi = 0; renderFc(); }

const LVLS = ["All","Easy","Medium","Hard","Extra Hard","JEE Main","JEE Advanced","Bonus"];
let curLvl = "All", mSel = {};
function renderFilters() {
  document.getElementById("qFilters").innerHTML = LVLS.map(l => {
    const cls = l === "All" ? "" : (LVL_CLASS[l] || "");
    return `<button class="tab-btn ${l===curLvl?"active":""} ${l===curLvl?cls:""}" onclick="curLvl='${l}';renderFilters();renderQuiz()">${l}</button>`;
  }).join("");
}
function ans(id, i) { const q = MCQS.find(x => x.id === id); st.qd[id] = [i]; st.qs[id] = q.a[0] === i; save(); renderQuiz(); }
function togM(id, i) { mSel[id] = mSel[id] || []; const p = mSel[id].indexOf(i); if (p>=0) mSel[id].splice(p,1); else mSel[id].push(i); renderQuiz(); }
function subM(id) { const q = MCQS.find(x => x.id === id); const c = (mSel[id]||[]).slice().sort().join(","); st.qd[id] = mSel[id]||[]; st.qs[id] = c === q.a.slice().sort().join(","); save(); renderQuiz(); }
function subN(id) { const q = MCQS.find(x => x.id === id); const v = parseFloat(document.getElementById("num"+id).value); if (isNaN(v)) return; st.qd[id] = v; st.qs[id] = Math.abs(v - q.num) <= q.tol; save(); renderQuiz(); }
function resetQuiz() { st.qd = {}; st.qs = {}; mSel = {}; save(); renderQuiz(); }

function renderQuiz() {
  const L = ["A","B","C","D"];
  document.getElementById("qList").innerHTML = MCQS.filter(q => curLvl==="All" || q.l===curLvl).map(q => {
    const done = st.qd[q.id] !== undefined, ok = st.qs[q.id];
    const lvlCls = LVL_CLASS[q.l] || "";
    const cardState = done ? (ok ? "q-right" : "q-wrong") : "";
    let body = "";
    if (q.type === "num") {
      body = `<div class="row"><input type="number" step="any" id="num${q.id}" value="${done?st.qd[q.id]:""}" placeholder="Enter numerical answer" /><button class="btn primary" onclick="subN(${q.id})">Check</button></div>`;
    } else if (q.type === "multi") {
      const pk = done ? st.qd[q.id] : (mSel[q.id]||[]);
      body = q.o.map((t,i) => {
        let c = "";
        if (done) {
          if (q.a.includes(i)) c = "correct";
          else if (pk.includes(i)) c = "wrong";
        } else if (pk.includes(i)) c = "selected";
        const icon = done ? (q.a.includes(i) ? "✓" : (pk.includes(i) ? "✗" : "")) : "";
        return `<button class="opt ${c}" onclick="togM(${q.id},${i})" ${done?"disabled":""}><b>${L[i]}.</b><span style="flex:1">${t}</span><b>${icon}</b></button>`;
      }).join("") + (!done ? `<button class="btn primary" style="margin-top:8px;" onclick="subM(${q.id})">Submit Selected</button>` : "");
    } else {
      body = q.o.map((t,i) => {
        let c = "";
        if (done) {
          if (q.a.includes(i)) c = "correct";
          else if (st.qd[q.id][0] === i) c = "wrong";
        }
        const icon = done ? (q.a.includes(i) ? "✓" : (st.qd[q.id][0] === i ? "✗" : "")) : "";
        return `<button class="opt ${c}" onclick="ans(${q.id},${i})" ${done?"disabled":""}><b>${L[i]}.</b><span style="flex:1">${t}</span><b>${icon}</b></button>`;
      }).join("");
    }
    const sol = done ? `<div class="sol ${ok?"good":"bad"}"><b>${ok?"✓ Correct!":"✗ Wrong Answer!"}</b> ${q.s}${q.type==="num"?` (Answer: <b>${q.num}</b>)`:""}</div>` : "";
    return `<div class="q-card ${cardState}"><span class="tag ${lvlCls}">${q.l} · Q${q.id}</span><div style="margin:9px 0;font-weight:600;font-size:15px;">${q.q}</div>${body}${sol}</div>`;
  }).join("");
}

// ===== UPGRADED THREE.JS 3D LAB (ALL 25 TOPICS + CINEMATIC HERO ATOM) =====
let activeTopicId = 1, params = { val: 1 };
function renderTopicPills() {
  let host = document.getElementById("topicPillsHost");
  if (!host) {
    host = document.createElement("div");
    host.id = "topicPillsHost";
    host.className = "topic-pills";
    const lab = document.querySelector("#tab-lab .card");
    const cbox = lab.querySelector(".canvas-box");
    lab.insertBefore(host, cbox);
  }
  host.innerHTML = TOPICS.map(x =>
    `<button class="topic-pill ${x.id===activeTopicId?"active":""}" onclick="openTopic3D(${x.id})">${x.id}. ${x.t}</button>`
  ).join("");
}

function initThree() {
  if (typeof THREE === "undefined") return;
  const mk = (el) => {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setSize(el.clientWidth || 500, el.clientHeight || 320);
    el.innerHTML = ""; el.appendChild(r.domElement); return r;
  };
  const drag = (el, g) => {
    let d=false, lx=0, ly=0;
    el.addEventListener("pointerdown", e => { d=true; lx=e.clientX; ly=e.clientY; });
    window.addEventListener("pointermove", e => { if (!d) return; g.rotation.y += (e.clientX-lx)*0.01; g.rotation.x += (e.clientY-ly)*0.01; lx=e.clientX; ly=e.clientY; });
    window.addEventListener("pointerup", () => d=false);
  };
  const lights = (s) => {
    s.add(new THREE.AmbientLight(0xffffff, 0.55));
    const k = new THREE.DirectionalLight(0x22d3ee, 1.5); k.position.set(5, 6, 7); s.add(k);
    const f = new THREE.DirectionalLight(0x818cf8, 1.2); f.position.set(-6, -3, 4); s.add(f);
    const r = new THREE.PointLight(0x34d399, 2.2, 20); r.position.set(0, 3, -5); s.add(r);
  };
  const stars = (s, n=180) => {
    const arr = new Float32Array(n*3);
    for (let i=0;i<n*3;i++) arr[i] = (Math.random()-0.5)*16;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    s.add(new THREE.Points(g, new THREE.PointsMaterial({color:0xbae6fd, size:0.055, transparent:true, opacity:.7})));
  };
  const sph = (r, color, pos=[0,0,0], emissive=0x000000, ei=0) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(r, 24, 24),
      new THREE.MeshPhysicalMaterial({color, emissive, emissiveIntensity:ei, roughness:0.18, metalness:0.15, clearcoat:0.85, clearcoatRoughness:0.12})
    );
    m.position.set(pos[0], pos[1], pos[2]); return m;
  };
  const bond = (a, b, color=0x94a3b8, rad=0.04) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(vb, va);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, dir.length(), 10), new THREE.MeshStandardMaterial({color, roughness:.3, metalness:.3}));
    m.position.copy(va).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.normalize());
    return m;
  };
  const water = (x=0,y=0,z=0,sc=1) => {
    const g = new THREE.Group();
    const h1 = [0.3*sc, 0.2*sc, 0], h2 = [-0.3*sc, 0.2*sc, 0];
    g.add(sph(0.24*sc, 0xf43f5e, [0,0,0], 0x4c0519, 0.2), sph(0.14*sc, 0xe2e8f0, h1), sph(0.14*sc, 0xe2e8f0, h2), bond([0,0,0], h1), bond([0,0,0], h2));
    g.position.set(x,y,z); return g;
  };

  // === CINEMATIC HERO ATOM (Clustered Protons + Neutrons + Glowing Orbitals) ===
  const hEl = document.getElementById("hero3d"), hs = new THREE.Scene();
  const hc = new THREE.PerspectiveCamera(44, (hEl.clientWidth||450)/(hEl.clientHeight||310), .1, 60);
  hc.position.z = 5.8; const hr = mk(hEl); lights(hs); stars(hs, 140);
  const hg = new THREE.Group(); hs.add(hg); drag(hEl, hg);

  // Tightly packed nucleus (protons + neutrons)
  const nucOffsets = [
    [0,0,0],[.28,.12,.1],[-.26,.14,-.1],[.1,-.28,.16],[-.12,-.24,-.18],
    [.18,.26,-.18],[-.18,-.1,.26],[.26,-.16,-.18],[-.22,.22,.16],[0,.22,-.26],
    [0,-.28,-.06],[.26,.04,-.24],[-.26,.02,.22]
  ];
  nucOffsets.forEach((p, i) => {
    hg.add(i%2===0 ? sph(0.22, 0xf43f5e, p, 0xbe123c, 0.55) : sph(0.21, 0x64748b, p, 0x1e293b, 0.25));
  });
  hg.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.68, 28, 28),
    new THREE.MeshBasicMaterial({color:0x818cf8, transparent:true, opacity:0.14})
  ));

  const orbits = [
    {r:1.55, tx:1.05, ty:0.25, c:0x22d3ee, sp:1.6, n:2},
    {r:1.95, tx:-0.85, ty:0.9, c:0x34d399, sp:1.15, n:2},
    {r:2.3, tx:0.35, ty:-1.1, c:0xc084fc, sp:0.9, n:2}
  ];
  const eList = [];
  orbits.forEach(o => {
    const rg = new THREE.Group(); rg.rotation.set(o.tx, o.ty, 0);
    rg.add(new THREE.Mesh(new THREE.TorusGeometry(o.r, 0.022, 16, 100), new THREE.MeshBasicMaterial({color:o.c, transparent:true, opacity:0.65})));
    for (let k=0;k<o.n;k++) {
      const e = sph(0.11, 0xffffff, [o.r,0,0], o.c, 1.8);
      rg.add(e); eList.push({e, r:o.r, sp:o.sp, ph:(k*Math.PI)});
    }
    hg.add(rg);
  });

  // === MAIN 3D LAB (ALL 25 TOPICS) ===
  const lEl = document.getElementById("lab3d"), ls = new THREE.Scene();
  const lc = new THREE.PerspectiveCamera(45, (lEl.clientWidth||800)/(lEl.clientHeight||390), .1, 60);
  lc.position.set(0, 0.4, 6.2); const lr = mk(lEl); lights(ls); stars(ls, 180);
  const lg = new THREE.Group(); ls.add(lg); drag(lEl, lg);

  window.rebuild3D = () => {
    while (lg.children.length) lg.remove(lg.children[0]);
    const topic = TOPICS.find(x => x.id === activeTopicId) || TOPICS[0];
    document.getElementById("sTitle").textContent = `${topic.id}. ${topic.t}`;
    document.getElementById("sMetric").textContent = topic.e;
    document.getElementById("sDesc").textContent = `${topic.d} — Trap: ${topic.tr}`;
    document.getElementById("sControls").innerHTML = `<div class="mini"><b>Active 3D Model (${topic.id}/25):</b> Drag to rotate, or tap any topic chip above.</div>`;

    const id = topic.id;
    if (id === 1) { // Dalton
      lg.add(sph(0.9, 0x818cf8, [-1.5,0,0], 0x312e81, .3), water(1.2, 0.4, 0, 1.2), water(1.3, -0.7, 0.2, 1.0));
    } else if (id === 2) { // Conservation of mass balance
      lg.add(bond([-2,0,0],[2,0,0],0xfbbf24,0.08), bond([0,-1.4,0],[0,0.4,0],0x94a3b8,0.1));
      lg.add(sph(0.35, 0x60a5fa, [-1.6,0.55,0]), sph(0.55, 0xf43f5e, [-1.1,0.75,0]), sph(0.7, 0x34d399, [1.5,0.7,0], 0x065f46, .35));
    } else if (id === 3) { // Definite proportions (two identical H2O sources)
      lg.add(water(-1.4, 0.3, 0, 1.35), water(1.4, 0.3, 0, 1.35), bond([-0.4,0.3,0],[0.4,0.3,0],0x34d399,0.04));
    } else if (id === 4) { // Multiple proportions CO vs CO2
      lg.add(sph(0.35,0x64748b,[-1.5,0,0]), sph(0.32,0xf43f5e,[-0.85,0,0]), bond([-1.5,0,0],[-0.85,0,0]));
      lg.add(sph(0.35,0x64748b,[1.2,0,0]), sph(0.32,0xf43f5e,[0.55,0,0]), sph(0.32,0xf43f5e,[1.85,0,0]), bond([0.55,0,0],[1.85,0,0]));
    } else if (id === 5) { // Gay-Lussac gas boxes 2:1 -> 2
      [[-1.8,0x60a5fa],[-0.9,0x60a5fa],[0.3,0xf43f5e],[1.5,0x34d399]].forEach(([x,c]) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.75,0.75,0.75), new THREE.MeshPhysicalMaterial({color:c, transparent:true, opacity:0.65, roughness:0.15}));
        b.position.set(x,0,0); lg.add(b);
      });
    } else if (id === 6) { // Avogadro equal boxes equal molecules
      [-1.4, 1.4].forEach((x, idx) => {
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.7,1.7,1.7), new THREE.MeshBasicMaterial({color:0x22d3ee, wireframe:true, transparent:true, opacity:.45}));
        box.position.x = x; lg.add(box);
        for (let i=0;i<6;i++) lg.add(sph(0.14, idx===0?0x60a5fa:0xfb923c, [x+(Math.random()-.5)*1.1,(Math.random()-.5)*1.1,(Math.random()-.5)*1.1]));
      });
    } else if (id === 7) { // Relative atomic mass C-12 ring
      for (let i=0;i<12;i++) {
        const a=(i/12)*Math.PI*2;
        lg.add(sph(0.18, i===0?0x34d399:0x64748b, [Math.cos(a)*1.4, Math.sin(a)*1.4, 0]));
      }
      lg.add(sph(0.55, 0xf43f5e, [0,0,0], 0x4c0519, .2));
    } else if (id === 8) { // Average atomic mass Cl-35 (3) vs Cl-37 (1)
      lg.add(sph(0.45,0x34d399,[-1.4,0.4,0]), sph(0.45,0x34d399,[-0.4,0.4,0]), sph(0.45,0x34d399,[0.6,0.4,0]), sph(0.54,0xc084fc,[1.6,-0.2,0]));
    } else if (id === 9) { // Gram atomic mass O vs O2
      lg.add(sph(0.45,0xf43f5e,[-1.4,0,0]), sph(0.45,0xf43f5e,[0.9,0,0]), sph(0.45,0xf43f5e,[1.8,0,0]), bond([0.9,0,0],[1.8,0,0]));
    } else if (id === 10 || id === 23) { // Formula mass / Formality NaCl 3D lattice
      for (let x=-1;x<=1;x++) for (let y=-1;y<=1;y++) for (let z=-1;z<=1;z++) {
        const isNa = (x+y+z)%2===0;
        lg.add(sph(isNa?0.2:0.26, isNa?0x818cf8:0x34d399, [x*0.95,y*0.95,z*0.95]));
      }
    } else if (id === 11) { // Mole cluster
      for (let i=0;i<14;i++) {
        const phi=Math.acos(1-2*(i+.5)/14), th=Math.PI*(1+Math.sqrt(5))*i;
        lg.add(water(1.65*Math.sin(phi)*Math.cos(th),1.65*Math.sin(phi)*Math.sin(th),1.65*Math.cos(phi),0.9));
      }
    } else if (id === 12) { // Methods to calculate moles (4-branch hub)
      lg.add(sph(0.5, 0x34d399, [0,0,0], 0x065f46, .4));
      [[1.7,0,0,0xf43f5e],[-1.7,0,0,0x60a5fa],[0,1.5,0,0xfbbf24],[0,-1.5,0,0xc084fc]].forEach(([x,y,z,c]) => {
        lg.add(bond([0,0,0],[x,y,z],c), sph(0.32,c,[x,y,z]));
      });
    } else if (id === 13) { // Empirical CH2O vs Molecular C6H12O6 ring
      const pts=[];
      for (let i=0;i<6;i++) {
        const a=(i/6)*Math.PI*2; const p=[Math.cos(a)*1.6, Math.sin(a*2)*0.2, Math.sin(a)*1.6]; pts.push(p);
        lg.add(sph(0.24,0x818cf8,p), sph(0.18,0xf43f5e,[p[0],p[1]+0.55,p[2]]), bond(p,[p[0],p[1]+0.55,p[2]]));
      }
      for (let i=0;i<6;i++) lg.add(bond(pts[i], pts[(i+1)%6], 0x34d399, 0.055));
    } else if (id === 14) { // Limiting reagent
      for (let i=0;i<4;i++) lg.add(water(-1.6+i*1.05, 0.7, 0, 0.95));
      lg.add(sph(0.22,0x60a5fa,[-0.8,-0.9,0]), sph(0.28,0xf43f5e,[0.8,-0.9,0]));
    } else if (id === 15 || id === 24) { // Yield / Strength bars
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.6, 0.9), new THREE.MeshPhysicalMaterial({color:0x818cf8, roughness:.2}));
      b1.position.set(-1.1, 0, 0);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.95, 0.9), new THREE.MeshPhysicalMaterial({color:0x34d399, roughness:.2}));
      b2.position.set(1.1, -0.32, 0);
      lg.add(b1, b2);
    } else if (id === 16 || id === 19 || id === 20) { // Beaker (Concentration / Molarity / Molality)
      const bk = new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.32,2.7,34,1,true), new THREE.MeshBasicMaterial({color:0x93c5fd,transparent:true,opacity:.22,side:THREE.DoubleSide}));
      const lq = new THREE.Mesh(new THREE.CylinderGeometry(1.32,1.26,id===19?1.95:1.6,34), new THREE.MeshPhysicalMaterial({color:0x22d3ee,transparent:true,opacity:.35,roughness:.1}));
      lq.position.y = id===19?-0.38:-0.55; lg.add(bk, lq);
      for (let i=0;i<16;i++) lg.add(sph(0.11, 0x34d399, [Math.cos(i*2.2)*0.8, -1.0+(i%5)*0.36, Math.sin(i*2.2)*0.8], 0x059669, .4));
    } else if (id === 17) { // Percentage 10x10 3D grid
      for (let x=0;x<5;x++) for (let y=0;y<5;y++) {
        const isSol = (x*5+y)<5;
        const c = new THREE.Mesh(new THREE.BoxGeometry(0.45,0.45,0.45), new THREE.MeshStandardMaterial({color:isSol?0x34d399:0x334155}));
        c.position.set((x-2)*0.65, (y-2)*0.65, 0); lg.add(c);
      }
    } else if (id === 18) { // Mole fraction ring (0.2 vs 0.8)
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.28, 20, 40, Math.PI*0.4), new THREE.MeshStandardMaterial({color:0xfb923c}));
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.28, 20, 80, Math.PI*1.6), new THREE.MeshStandardMaterial({color:0x22d3ee}));
      r2.rotation.z = Math.PI*0.4; lg.add(r1, r2);
    } else if (id === 21 || id === 22) { // ppm / ppb glowing trace particle
      const chamber = new THREE.Mesh(new THREE.BoxGeometry(2.6,2.6,2.6), new THREE.MeshBasicMaterial({color:0x64748b,wireframe:true,transparent:true,opacity:.35}));
      lg.add(chamber, sph(0.24, id===21?0xfbbf24:0xf43f5e, [0.3,0.1,0.2], id===21?0xd97706:0xbe123c, 1.5));
    } else { // 25. POAC conserved O atoms
      lg.add(sph(0.42,0xc084fc,[-1.5,0,0]));
      [[-1.0,0.6,0],[-1.0,-0.6,0],[-2.0,0,0]].forEach(p => { lg.add(sph(0.22,0xf43f5e,p), bond([-1.5,0,0],p)); });
      lg.add(sph(0.32,0xf43f5e,[1.1,0.4,0]), sph(0.32,0xf43f5e,[1.7,0.4,0]), bond([1.1,0.4,0],[1.7,0.4,0]), sph(0.32,0xf43f5e,[1.4,-0.5,0]));
    }
  };
  window.rebuild3D();

  const loop = (ts) => {
    const t = ts * 0.001;
    hg.rotation.y += 0.0045;
    hg.position.y = Math.sin(t * 1.4) * 0.08;
    lg.rotation.y += 0.0055;
    eList.forEach(o => o.e.position.set(Math.cos(t*o.sp + o.ph)*o.r, Math.sin(t*o.sp + o.ph)*o.r, 0));
    hr.render(hs, hc); lr.render(ls, lc);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

renderTopicPills(); renderNotes(); renderChk(); renderFc(); renderFilters(); renderQuiz(); syncStats(); initThree();
