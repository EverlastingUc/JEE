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
  {id:2,l:"Easy",q:"4 g H2 reacts completely with 32 g O2. Mass of water formed is",o:["18 g","36 g","28 g","34 g"],a:[1],s:"4 + 32 = 36 g."},
  {id:3,l:"Easy",q:"Number of moles in 44 g CO2 is",o:["1","0.5","2","44"],a:[0],s:"Molar mass = 44 g/mol."},
  {id:4,l:"Easy",q:"Number of molecules in 0.5 mol gas is",o:["6.022e23","1.204e24","3.011e23","1.5e23"],a:[2],s:"0.5 * 6.022e23."},
  {id:5,l:"Easy",q:"Empirical formula of C6H12O6 is",o:["C2H4O2","CH2O","CHO","C6H12O6"],a:[1],s:"Divide by 6."},
  {id:6,l:"Easy",q:"Which does NOT change with temperature?",o:["Molarity","Formality","Molality","Strength"],a:[2],s:"Molality uses mass only."},
  {id:7,l:"Medium",q:"Boron has 20% B-10 and 80% B-11. Average atomic mass is",o:["10.2 u","10.5 u","11.2 u","10.8 u"],a:[3],s:"0.2*10 + 0.8*11 = 10.8 u."},
  {id:8,l:"Medium",q:"Volume of 8 g O2 at 273 K, 1 atm is",o:["5.6 L","11.2 L","2.8 L","22.4 L"],a:[0],s:"0.25 * 22.4 = 5.6 L."},
  {id:9,l:"Medium",q:"4 g NaOH in 250 mL solution. Molarity is",o:["0.1 M","0.4 M","0.25 M","1.6 M"],a:[1],s:"0.1 / 0.25 = 0.4 M."},
  {id:10,l:"Medium",q:"2 mol N2 + 3 mol H2 -> max moles of NH3 formed",o:["4","3","2","5"],a:[2],s:"H2 is limiting: 3 * 2/3 = 2."},
  {id:11,l:"Hard",q:"49% (w/w) H2SO4, density 1.25 g/mL. Molarity is",o:["5.00 M","6.25 M","4.00 M","12.5 M"],a:[1],s:"0.49 * 1250 / 98 = 6.25 M."},
  {id:12,l:"Hard",q:"Molarity of pure water (1 g/mL) is about",o:["18 M","1 M","55.56 M","100 M"],a:[2],s:"1000 / 18 = 55.56 M."},
  {id:13,l:"Extra Hard",q:"Mole fraction of solute in aqueous soln is 0.2. Molality is",o:["11.11 m","13.89 m","0.25 m","2.78 m"],a:[1],s:"0.2 / (0.8 * 0.018) = 13.89 m."},
  {id:14,l:"Extra Hard",q:"64 g S -> SO2 (80%) -> SO3 (90%) -> H2SO4 (100%). Mass of acid",o:["141.12 g","196 g","156.8 g","176.4 g"],a:[0],s:"2*0.8*0.9*98 = 141.12 g."},
  {id:15,l:"JEE Main",q:"Density of 3 M NaCl is 1.25 g/mL. Molality is about",o:["3.00 m","2.40 m","3.75 m","2.79 m"],a:[3],s:"Water = 1074.5 g -> 3/1.0745 = 2.79 m."},
  {id:16,l:"JEE Main",q:"0.001 M CaSO4 hardness as ppm of CaCO3 is",o:["136 ppm","10 ppm","100 ppm","1000 ppm"],a:[2],s:"0.001*100 g/L = 100 ppm."},
  {id:17,l:"JEE Advanced",type:"multi",q:"[One or more correct] Independent of temperature:",o:["Molality","Mole fraction","Mass %","Molarity"],a:[0,1,2],s:"Only molarity uses volume."},
  {id:18,l:"JEE Advanced",type:"num",q:"[Numerical] Max mass (g) of HNO3 from 170 g NH3 (Ostwald, NO recycled):",num:630,tol:1,s:"POAC on N: 10 mol -> 630 g."},
  {id:19,l:"Bonus",q:"An oleum sample is labelled 109%. Mass % of free SO3 is",o:["9%","60%","20%","40%"],a:[3],s:"9 g H2O = 0.5 mol needs 40 g SO3."},
  {id:20,l:"Bonus",q:"23.2 g FeO + Fe2O3 oxidized gives 24.0 g Fe2O3. Ratio FeO:Fe2O3",o:["2:1","1:2","1:1","3:1"],a:[2],s:"0.1 mol FeO : 0.1 mol Fe2O3 = 1:1."}
];

const KEY = "anurag06_state_v1";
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

function renderNotes(q = "") {
  const s = q.toLowerCase();
  document.getElementById("notesGrid").innerHTML = TOPICS.filter(x => !s || `${x.t} ${x.d} ${x.tr}`.toLowerCase().includes(s)).map(x => {
    const done = !!st.chk["t"+x.id];
    return `<div class="topic ${done?"done":""}"><div class="row" style="justify-content:space-between;margin:0;"><h3>${x.id}. ${x.t}</h3><button class="tag ${done?"good":""}" onclick="toggleChk('t${x.id}')">${done?"Done":"Mark"}</button></div><div class="def">${x.d}</div><div class="mini"><b>Example:</b> ${x.e}</div><div class="mini" style="color:#fde68a;"><b>Trap:</b> ${x.tr}</div></div>`;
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
  document.getElementById("fcNum").textContent = `${fi+1}/${deck.length}`;
  document.getElementById("fcFront").textContent = x.t;
  document.getElementById("fcDef").textContent = x.d;
  document.getElementById("fcTrap").textContent = "Trap: " + x.tr;
}
function moveFc(d) { fi = (fi + d + deck.length) % deck.length; renderFc(); }
function shuffleFc() { deck.sort(() => Math.random() - 0.5); fi = 0; renderFc(); }

const LVLS = ["All","Easy","Medium","Hard","Extra Hard","JEE Main","JEE Advanced","Bonus"];
let curLvl = "All", mSel = {};
function renderFilters() {
  document.getElementById("qFilters").innerHTML = LVLS.map(l => `<button class="tab-btn ${l===curLvl?"active":""}" onclick="curLvl='${l}';renderFilters();renderQuiz()">${l}</button>`).join("");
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
    let body = "";
    if (q.type === "num") {
      body = `<div class="row"><input type="number" id="num${q.id}" value="${done?st.qd[q.id]:""}" placeholder="Answer" /><button class="btn primary" onclick="subN(${q.id})">Check</button></div>`;
    } else if (q.type === "multi") {
      const pk = done ? st.qd[q.id] : (mSel[q.id]||[]);
      body = q.o.map((t,i) => `<button class="opt ${done?(q.a.includes(i)?"correct":pk.includes(i)?"wrong":""):(pk.includes(i)?"selected":"")}" onclick="togM(${q.id},${i})" ${done?"disabled":""}><b>${L[i]}.</b><span>${t}</span></button>`).join("") + (!done ? `<button class="btn primary" style="margin-top:8px;" onclick="subM(${q.id})">Submit</button>` : "");
    } else {
      body = q.o.map((t,i) => `<button class="opt ${done?(q.a.includes(i)?"correct":st.qd[q.id][0]===i?"wrong":""):""}" onclick="ans(${q.id},${i})" ${done?"disabled":""}><b>${L[i]}.</b><span>${t}</span></button>`).join("");
    }
    return `<div class="q-card"><span class="tag">${q.l} · Q${q.id}</span><div style="margin:8px 0;font-weight:600;">${q.q}</div>${body}${done?`<div class="sol"><b>${ok?"Correct!":"Wrong."}</b> ${q.s}</div>`:""}</div>`;
  }).join("");
}

// ===== THREE.JS 3D LAB =====
let sceneMode = "mole", params = { moles: 1, h2: 5, o2: 2, temp: 25, n: 6 };
function initThree() {
  if (typeof THREE === "undefined") return;
  const mk = (el) => {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setSize(el.clientWidth || 500, el.clientHeight || 320);
    el.innerHTML = ""; el.appendChild(r.domElement); return r;
  };
  const drag = (el, g) => {
    let d=false, lx=0, ly=0;
    el.addEventListener("pointerdown", e => { d=true; lx=e.clientX; ly=e.clientY; });
    window.addEventListener("pointermove", e => { if (!d) return; g.rotation.y += (e.clientX-lx)*0.01; g.rotation.x += (e.clientY-ly)*0.01; lx=e.clientX; ly=e.clientY; });
    window.addEventListener("pointerup", () => d=false);
  };
  const light = (s) => { s.add(new THREE.AmbientLight(0xffffff,.6)); const l = new THREE.DirectionalLight(0x6ee7b7,1.4); l.position.set(5,6,7); s.add(l); };

  // Hero Atomic Orbital
  const hEl = document.getElementById("hero3d"), hs = new THREE.Scene(), hc = new THREE.PerspectiveCamera(45, (hEl.clientWidth||450)/(hEl.clientHeight||290), .1, 50);
  hc.position.z = 5.4; const hr = mk(hEl); light(hs);
  const hg = new THREE.Group(); hs.add(hg); drag(hEl, hg);
  hg.add(new THREE.Mesh(new THREE.SphereGeometry(.55,28,28), new THREE.MeshStandardMaterial({color:0x818cf8,emissive:0x312e81})));
  const els = [[1.5,.9,0x6ee7b7,1.4],[1.85,-.7,0xf472b6,1],[2.15,.3,0x60a5fa,.8]].map(([r,tx,c,sp]) => {
    const rg = new THREE.Group(); rg.rotation.set(tx, .4, 0);
    rg.add(new THREE.Mesh(new THREE.TorusGeometry(r,.025,10,64), new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.3})));
    const e = new THREE.Mesh(new THREE.SphereGeometry(.1,16,16), new THREE.MeshStandardMaterial({color:0xffffff,emissive:c}));
    rg.add(e); hg.add(rg); return {e,r,sp};
  });

  // Main Lab
  const lEl = document.getElementById("lab3d"), ls = new THREE.Scene(), lc = new THREE.PerspectiveCamera(45, (lEl.clientWidth||800)/(lEl.clientHeight||370), .1, 50);
  lc.position.set(0,.4,6); const lr = mk(lEl); light(ls);
  const lg = new THREE.Group(); ls.add(lg); drag(lEl, lg);

  const water = (p) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(.24,18,18), new THREE.MeshStandardMaterial({color:0xfb7185})));
    const h1 = new THREE.Mesh(new THREE.SphereGeometry(.14,14,14), new THREE.MeshStandardMaterial({color:0xe2e8f0})); h1.position.set(.3,.2,0);
    const h2 = h1.clone(); h2.position.set(-.3,.2,0); g.add(h1,h2); g.position.copy(p); return g;
  };

  window.rebuild3D = () => {
    while (lg.children.length) lg.remove(lg.children[0]);
    const m = document.getElementById("sMetric");
    if (sceneMode === "mole") {
      const cnt = Math.round(params.moles * 4);
      for (let i=0;i<cnt;i++) {
        const phi = Math.acos(1 - 2*(i+.5)/cnt), th = Math.PI*(1+Math.sqrt(5))*i;
        lg.add(water(new THREE.Vector3(1.5*Math.sin(phi)*Math.cos(th), 1.5*Math.sin(phi)*Math.sin(th), 1.5*Math.cos(phi))));
      }
      m.textContent = `${params.moles} mol · ${params.moles*18} g H2O`;
    } else if (sceneMode === "limiting") {
      const w = Math.min(params.h2, params.o2*2), lh = params.h2 - w, lo = params.o2 - w/2;
      for (let i=0;i<w;i++) lg.add(water(new THREE.Vector3(-2+(i%4)*1.3, 1-Math.floor(i/4)*.9, 0)));
      for (let i=0;i<lh;i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.18,14,14), new THREE.MeshStandardMaterial({color:0x60a5fa})); s.position.set(-1.6+i*.5,-1.1,0); lg.add(s); }
      for (let i=0;i<lo;i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.23,14,14), new THREE.MeshStandardMaterial({color:0xfb7185})); s.position.set(1.1+i*.6,-1.1,0); lg.add(s); }
      m.textContent = `H2O: ${w} · Left H2:${lh}, O2:${lo}`;
    } else if (sceneMode === "conc") {
      const exp = 1 + ((params.temp-10)/80)*.3;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.3,2.7,30,1,true), new THREE.MeshStandardMaterial({color:0xcbd5e1,transparent:true,opacity:.22,side:THREE.DoubleSide}));
      const l = new THREE.Mesh(new THREE.CylinderGeometry(1.32,1.26,1.6*exp,30), new THREE.MeshStandardMaterial({color:0x38bdf8,transparent:true,opacity:.35}));
      l.position.y = -1.35 + .8*exp; lg.add(b,l);
      for (let i=0;i<14;i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.1,12,12), new THREE.MeshStandardMaterial({color:0x6ee7b7})); p.position.set(Math.cos(i*2.1)*.8, -1+(i%5)*.4*exp, Math.sin(i*2.1)*.8); lg.add(p); }
      m.textContent = `T=${params.temp}°C · M≈${(1/exp).toFixed(2)} (drops) · m=1.00 (same)`;
    } else {
      for (let i=0;i<params.n;i++) {
        const a = (i/params.n)*Math.PI*2, R = params.n===1?0:1.6;
        const c = new THREE.Mesh(new THREE.SphereGeometry(.24,16,16), new THREE.MeshStandardMaterial({color:0x818cf8}));
        c.position.set(Math.cos(a)*R, 0, Math.sin(a)*R);
        const o = new THREE.Mesh(new THREE.SphereGeometry(.18,16,16), new THREE.MeshStandardMaterial({color:0xfb7185}));
        o.position.set(Math.cos(a)*R, .55, Math.sin(a)*R); lg.add(c,o);
      }
      m.textContent = `C${params.n}H${2*params.n}O${params.n} (${params.n*30} g/mol)`;
    }
  };
  window.rebuild3D();

  const loop = (ts) => {
    const t = ts*.001; hg.rotation.y += .004; lg.rotation.y += .005;
    els.forEach(o => o.e.position.set(Math.cos(t*o.sp)*o.r, Math.sin(t*o.sp)*o.r, 0));
    hr.render(hs, hc); lr.render(ls, lc); requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

function renderSceneUI() {
  const c = document.getElementById("sControls"), t = document.getElementById("sTitle"), d = document.getElementById("sDesc");
  document.querySelectorAll("[data-scene]").forEach(b => b.classList.toggle("primary", b.dataset.scene === sceneMode));
  if (sceneMode === "mole") {
    t.textContent = "1. Atom & Mole Cluster";
    c.innerHTML = `<label>Moles: <b>${params.moles}</b><input type="range" min="0.5" max="4" step="0.5" value="${params.moles}" oninput="params.moles=+this.value;renderSceneUI();window.rebuild3D&&window.rebuild3D()" /></label>`;
    d.textContent = "Doubling moles doubles both mass (18 g/mol for H2O) and particle count.";
  } else if (sceneMode === "limiting") {
    t.textContent = "2. Limiting Reagent (2H2 + O2)";
    c.innerHTML = `<label>H2: <b>${params.h2}</b><input type="range" min="1" max="8" value="${params.h2}" oninput="params.h2=+this.value;renderSceneUI();window.rebuild3D&&window.rebuild3D()" /></label><label>O2: <b>${params.o2}</b><input type="range" min="1" max="5" value="${params.o2}" oninput="params.o2=+this.value;renderSceneUI();window.rebuild3D&&window.rebuild3D()" /></label>`;
    d.textContent = "Smallest moles/coefficient is the limiting reagent; leftovers stay below.";
  } else if (sceneMode === "conc") {
    t.textContent = "3. Molarity vs Molality";
    c.innerHTML = `<label>Temp (°C): <b>${params.temp}</b><input type="range" min="10" max="90" step="5" value="${params.temp}" oninput="params.temp=+this.value;renderSceneUI();window.rebuild3D&&window.rebuild3D()" /></label>`;
    d.textContent = "Higher temperature expands liquid volume so Molarity changes, Molality stays constant.";
  } else {
    t.textContent = "4. Empirical CH2O x n -> Molecular";
    c.innerHTML = `<label>n: <b>${params.n}</b><input type="range" min="1" max="6" value="${params.n}" oninput="params.n=+this.value;renderSceneUI();window.rebuild3D&&window.rebuild3D()" /></label>`;
    d.textContent = "Slide from n=1 (CH2O) to n=6 (Glucose C6H12O6).";
  }
}
document.querySelectorAll("[data-scene]").forEach(b => b.onclick = () => { sceneMode = b.dataset.scene; renderSceneUI(); if (window.rebuild3D) window.rebuild3D(); });

renderNotes(); renderChk(); renderFc(); renderFilters(); renderQuiz(); renderSceneUI(); syncStats(); initThree();
