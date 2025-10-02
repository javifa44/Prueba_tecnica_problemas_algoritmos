const nInput = document.getElementById('pon');
const btn    = document.getElementById('btnCalcular');
const out    = document.getElementById('resultado');

// Fila n del triángulo de Pascal con BigInt
function filaPascal(n) {
  const fila = [];
  let c = 1n;                 
  for (let k = 0n; k <= BigInt(n); k++) {
    fila.push(c);
    // C(n,k+1) = C(n,k) * (n-k) / (k+1)
    c = (c * (BigInt(n) - k)) / (k + 1n);
  }
  return fila; 
}

// Construimos la expresion simbólica de (a+b)^n
function expansionAB(n, coef) {
  const terminos = [];
  for (let k = 0; k <= n; k++) {
    const aExp = n - k;
    const bExp = k;
    const c = coef[k];

  
    const cTxt = (c === 1n && (aExp > 0 || bExp > 0)) ? '' : c.toString();

    // Texto de a^exp
    let aTxt = '';
    if (aExp > 0) aTxt = (aExp === 1) ? 'a' : `a^${aExp}`;

    // Texto de b^exp
    let bTxt = '';
    if (bExp > 0) bTxt = (bExp === 1) ? 'b' : `b^${bExp}`;

  
    const piezas = [cTxt, aTxt, bTxt].filter(Boolean);
    terminos.push(piezas.join(''));
  }
  return terminos.join(' + ').replace(/\+\s-\s/g, '- ');
}

function calcular() {
  const n = Number(nInput.value);
  if (!Number.isInteger(n) || n < 0) {
    out.textContent = 'Ingresa un entero n ≥ 0.';
    out.className = 'error';
    return;
  }

  const coef = filaPascal(n);                
  const coefStr = coef.map(x => x.toString()).join(', ');
  const exp    = expansionAB(n, coef);

  out.className = '';
  out.textContent = `Coeficientes (fila n=${n}): [${coefStr}]\n\n(a + b)^${n} = ${exp}`;
}

btn.addEventListener('click', calcular);
nInput.addEventListener('keydown', e => { if (e.key === 'Enter') calcular(); });
