// --- BIBLIOTHÈQUE PHYSIQUE (20 LOIS) ---
const physicsData = [
    { name: "Gravitation", category: "Mécanique", formula: "F = G * (m1 * m2) / d^2", vars: ["m1", "m2", "d"], unit: "N" },
    { name: "Loi de Newton", category: "Mécanique", formula: "F = m * a", vars: ["m", "a"], unit: "N" },
    { name: "Énergie Cinétique", category: "Mécanique", formula: "Ec = 0.5 * m * v^2", vars: ["m", "v"], unit: "J" },
    { name: "Énergie Potentielle", category: "Mécanique", formula: "Ep = m * g * h", vars: ["m", "h"], unit: "J" },
    { name: "Poids", category: "Mécanique", formula: "P = m * g", vars: ["m"], unit: "N" },
    { name: "Loi d'Ohm", category: "Électricité", formula: "U = R * I", vars: ["R", "I"], unit: "V" },
    { name: "Puissance P=UI", category: "Électricité", formula: "P = U * I", vars: ["U", "I"], unit: "W" },
    { name: "Loi de Joule", category: "Électricité", formula: "Q = R * I^2 * t", vars: ["R", "I", "t"], unit: "J" },
    { name: "Loi de Coulomb", category: "Électricité", formula: "F = k * (q1 * q2) / d^2", vars: ["q1", "q2", "d"], unit: "N" },
    { name: "Capacité", category: "Électricité", formula: "Q = C * U", vars: ["C", "U"], unit: "C" },
    { name: "Gaz Parfaits", category: "Thermodynamique", formula: "P = (n * R * T) / V", vars: ["n", "T", "V"], unit: "Pa" },
    { name: "Loi de Stefan", category: "Thermodynamique", formula: "P = s * A * T^4", vars: ["A", "T"], unit: "W" },
    { name: "Carnot", category: "Thermodynamique", formula: "e = 1 - (Tf / Tc)", vars: ["Tf", "Tc"], unit: "ratio" },
    { name: "Chaleur", category: "Thermodynamique", formula: "Q = m * c * dT", vars: ["m", "c", "dT"], unit: "J" },
    { name: "Travail Gaz", category: "Thermodynamique", formula: "W = -P * dV", vars: ["P", "dV"], unit: "J" },
    { name: "Snell-Descartes", category: "Optique", formula: "n2 = (n1 * sin(i1)) / sin(i2)", vars: ["n1", "i1", "i2"], unit: "ind" },
    { name: "Énergie Photon", category: "Optique", formula: "E = h * f", vars: ["f"], unit: "J" },
    { name: "Vergence", category: "Optique", formula: "V = 1 / f", vars: ["f"], unit: "δ" },
    { name: "Loi de Malus", category: "Optique", formula: "I = I0 * cos(a)^2", vars: ["I0", "a"], unit: "W/m2" },
    { name: "Indice n=c/v", category: "Optique", formula: "n = c / v", vars: ["v"], unit: "ind" }
];

const physConstants = { G: 6.674e-11, c: 299792458, R: 8.314, h: 6.626e-34, g: 9.81, s: 5.67e-8, k: 8.98e9 };

// --- SCHÉMAS SVG (DATA URIs) ---
const gateSchemas = {
    and: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Cpath d='M10 10v30h15c15 0 25-10 25-15s-10-15-25-15z' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='15' x2='10' y2='15' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='35' x2='10' y2='35' stroke='black' stroke-width='2'/%3E%3Cline x1='50' y1='25' x2='60' y2='25' stroke='black' stroke-width='2'/%3E%3C/svg%3E",
    or: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Cpath d='M10 10c10 0 15 10 15 15s-5 15-15 15c10 0 40 0 40-15s-30-15-40-15z' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='15' x2='12' y2='15' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='35' x2='12' y2='35' stroke='black' stroke-width='2'/%3E%3Cline x1='50' y1='25' x2='60' y2='25' stroke='black' stroke-width='2'/%3E%3C/svg%3E",
    xor: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Cpath d='M5 10c10 0 15 10 15 15s-5 15-15 15M12 10c10 0 15 10 15 15s-5 15-12 15c10 0 40 0 40-15s-30-15-40-15z' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='15' x2='8' y2='15' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='35' x2='8' y2='35' stroke='black' stroke-width='2'/%3E%3Cline x1='52' y1='25' x2='62' y2='25' stroke='black' stroke-width='2'/%3E%3C/svg%3E",
    nand: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Cpath d='M10 10v30h15c15 0 25-10 25-15s-10-15-25-15z' fill='none' stroke='black' stroke-width='2'/%3E%3Ccircle cx='54' cy='25' r='4' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='15' x2='10' y2='15' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='35' x2='10' y2='35' stroke='black' stroke-width='2'/%3E%3Cline x1='58' y1='25' x2='68' y2='25' stroke='black' stroke-width='2'/%3E%3C/svg%3E",
    nor: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Cpath d='M10 10c10 0 15 10 15 15s-5 15-15 15c10 0 40 0 40-15s-30-15-40-15z' fill='none' stroke='black' stroke-width='2'/%3E%3Ccircle cx='54' cy='25' r='4' fill='none' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='15' x2='12' y2='15' stroke='black' stroke-width='2'/%3E%3Cline x1='0' y1='35' x2='12' y2='35' stroke='black' stroke-width='2'/%3E%3Cline x1='58' y1='25' x2='68' y2='25' stroke='black' stroke-width='2'/%3E%3C/svg%3E"
};

// --- NAVIGATION ---
function showMode(mode) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    const targetId = (mode === 'classic' || mode === 'scientific') ? 'view-calc' : `view-${mode}`;
    document.getElementById(targetId).classList.add('active');
    document.getElementById(`btn-${mode}`).classList.add('active');
    
    document.getElementById('mode-title').innerText = "Mode " + mode.toUpperCase();
    
    if (mode === 'classic' || mode === 'scientific') generateKeypad(mode);
    if (mode === 'physics') loadPhysics();
    if (mode === 'logic') updateLogic();
}

// --- CALC ---
function generateKeypad(type) {
    const keypad = document.getElementById('keypad');
    let keys = [];

    if (type === 'scientific') {
        keypad.style.gridTemplateColumns = "repeat(6, 1fr)";
        keys = [
            'sin(', 'cos(', 'tan(', 'log(', 'ln(', 'exp(',
            'asin(', 'acos(', 'atan(', 'sqrt(', '^', 'fact(',
            'abs(', 'mod', 'PI', 'e', '(', ')',
            '7', '8', '9', 'DEL', 'C', '/',
            '4', '5', '6', '*', '-', '+',
            '1', '2', '3', '0', '.', '='
        ];
    } else {
        keypad.style.gridTemplateColumns = "repeat(4, 1fr)";
        keys = [
            'C', 'DEL', '/',
            '7', '8', '9', '*',
            '4', '5', '6', '-',
            '1', '2', '3', '+',
            '0', '.', '='
        ];
    }
    
    keypad.innerHTML = ""; 
    keys.forEach(k => {
        const btn = document.createElement('button');
        
        btn.innerText = (k === '(' || k === ')') ? k : k.replace('(', '');
        
        let classes = [];
        if (isNaN(k) && k !== '.' && k !== '0') classes.push('btn-op');
        if (k === '=') classes.push('btn-eq');
        
        if (type === 'classic' && (k === 'C' || k === '=')) classes.push('btn-large');

        btn.className = classes.join(' ');
        btn.onclick = () => handleInput(k);
        keypad.appendChild(btn);
    });
}

function handleInput(k) {
    const screen = document.getElementById('main-screen');
    if (k === 'C') { screen.value = ''; document.getElementById('history').innerText = 'Prêt'; }
    else if (k === 'DEL') screen.value = screen.value.slice(0, -1);
    else if (k === '=') {
        try {
            document.getElementById('history').innerText = screen.value + " =";
            let exp = screen.value.replace('ln', 'log').replace('PI', 'pi');
            let res = math.evaluate(exp);
            screen.value = Number.isInteger(res) ? res : res.toPrecision(6);
        } catch { screen.value = "Erreur"; }
    } else { screen.value += k; }
}

// --- PHYSICS (AVEC LES PILLS) ---
let currentPhysicsCategory = 'all';

function filterPhysics(cat, btn) {
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    currentPhysicsCategory = cat;
    loadPhysics();
}

function loadPhysics() {
    const list = document.getElementById('physics-list');
    const filtered = currentPhysicsCategory === 'all' ? physicsData : physicsData.filter(p => p.category === currentPhysicsCategory);

    list.innerHTML = filtered.map((p, idx) => `
        <div class="formula-card">
            <small style="color:var(--accent)">${p.category}</small>
            <h4>${p.name}</h4>
            <code>${p.formula}</code>
            ${p.vars.map(v => `<input type="number" placeholder="${v}" id="phys-${idx}-${v}">`).join('')}
            <button class="btn-eq" style="width:100%;padding:10px;border:none;border-radius:10px;margin-top:10px;cursor:pointer" onclick="solvePhys(${idx}, '${p.name}')">Calculer</button>
            <div id="res-${idx}" style="margin-top:10px;font-weight:bold;color:#10b981;text-align:center"></div>
        </div>
    `).join('');
}

function solvePhys(displayIdx, name) {
    const p = physicsData.find(item => item.name === name);
    let scope = { ...physConstants };
    p.vars.forEach(v => scope[v] = parseFloat(document.getElementById(`phys-${displayIdx}-${v}`).value));
    try {
        const expression = p.formula.split('=')[1];
        const res = math.evaluate(expression, scope);
        document.getElementById(`res-${displayIdx}`).innerText = `${res.toPrecision(4)} ${p.unit}`;
    } catch { document.getElementById(`res-${displayIdx}`).innerText = "Erreur"; }
}

// --- GRAPHS (AVEC MULTI-COURBES DYNAMIQUE) ---
function addFunctionInput() {
    const container = document.getElementById('graph-inputs-container');
    const count = container.children.length;

    if (count < 5) {
        const div = document.createElement('div');
        div.className = 'graph-input-group';
        div.innerHTML = `
            <input type="text" class="func-input" placeholder="Autre fonction..." oninput="drawGraph()">
            <button class="btn-remove" onclick="this.parentElement.remove(); drawGraph(); checkMaxFunctions();">✕</button>
        `;
        container.appendChild(div);
    }
    checkMaxFunctions();
}

function checkMaxFunctions() {
    const container = document.getElementById('graph-inputs-container');
    const btn = document.getElementById('add-func-btn');
    const hint = document.getElementById('max-hint');
    
    if (container.children.length >= 5) {
        btn.style.display = 'none';
        hint.style.display = 'block';
    } else {
        btn.style.display = 'block';
        hint.style.display = 'none';
    }
}

function drawGraph() {
    const inputs = document.querySelectorAll('.func-input');
    const functions = Array.from(inputs).map(i => i.value.trim()).filter(v => v !== "");
    
    if (functions.length === 0) return;

    const colors = ['#38bdf8', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];
    try {
        const data = functions.map((f, i) => ({ 
            fn: f, 
            color: colors[i % colors.length], 
            sampler: 'builtIn', 
            graphType: 'polyline' 
        }));
        
        window.functionPlot({ 
            target: '#graph-canvas', 
            width: document.getElementById('graph-canvas').clientWidth, 
            height: 450, 
            grid: true, 
            data: data 
        });
    } catch (e) {
        console.log("Erreur de syntaxe dans la fonction");
    }
}

// --- LOGIC ---
let bits = { a: 0, b: 0 };
function toggleBit(id) {
    bits[id] = bits[id] === 0 ? 1 : 0;
    const btn = document.getElementById(`bit-${id}`);
    btn.innerText = `${id.toUpperCase()}: ${bits[id]}`;
    btn.classList.toggle('on');
    updateLogic();
}

function updateLogic() {
    const type = document.getElementById('gate-type').value;
    const outLed = document.getElementById('gate-output');
    const schema = document.getElementById('gate-schema');
    let res = 0;

    switch(type) {
        case 'and':  res = bits.a && bits.b; break;
        case 'or':   res = bits.a || bits.b; break;
        case 'xor':  res = bits.a ^ bits.b; break;
        case 'nand': res = !(bits.a && bits.b) ? 1 : 0; break;
        case 'nor':  res = !(bits.a || bits.b) ? 1 : 0; break;
    }

    outLed.innerText = res;
    outLed.className = res === 1 ? 'led active' : 'led';
    schema.innerHTML = `<img src="${gateSchemas[type]}" alt="${type} gate">`;
}

window.onload = () => showMode('classic');