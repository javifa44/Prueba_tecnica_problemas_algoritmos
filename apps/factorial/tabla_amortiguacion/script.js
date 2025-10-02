// ====== Referencias a la UI ======
const montoEl   = document.getElementById('monto');
const tasaEl    = document.getElementById('tasa');   // % mensual (ej. 1.5)
const plazoEl   = document.getElementById('plazo');  // meses (ej. 6)
const btnCal    = document.getElementById('btnCalcular');
const btnLimpiar    = document.getElementById('btnLimpiar');

const resumenEl = document.getElementById('resumen');
const tbody     = document.getElementById('tbody');
const totInt    = document.getElementById('totInteres');
const totAbono    = document.getElementById('totAbono');
const totPago    = document.getElementById('totPago');

// ====== Utilidades de formato / redondeo ======
const fmtQ = new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' });

const toCents  = x => Math.round(Number(x) * 100);  
const fromCent = c => c / 100;                      
const fmtQtz   = c => fmtQ.format(fromCent(c));     
// ====== Lógica principal: cuota sobre saldos (abono fijo) ======
function calcularAmortizacion() {
  // 1) Validaciones básicas
  const monto = Number(montoEl.value);
  const tasaP = Number(tasaEl.value);
  const plazo = Number(plazoEl.value);
  //aplicamos unas validaciones para asegurarnos que los valores sean los correctos

  if (!(monto > 0) || !(tasaP >= 0) || !(Number.isInteger(plazo) && plazo > 0)) {
    resumenEl.textContent = 'Revisa los datos: monto > 0, tasa ≥ 0 y plazo entero > 0.';
    resumenEl.className = 'error';
    return;
  }


  const M_c   = toCents(monto);      // monto en centavos
  const i     = tasaP / 100;         // tasa mensual (decimal)
  const N     = plazo;               // meses
  const A_c_f = Math.round(M_c / N); // abono fijo redondeado a centavos (para los meses 1..N-1)

  // Limpiamos  la tabla
  tbody.innerHTML = '';
  resumenEl.textContent = '';
  resumenEl.className = 'help';

  let saldo_c = M_c;
  let totI_c = 0, totA_c = 0, totP_c = 0;

  for (let t = 1; t <= N; t++){ 
    const saldoInicio_c = saldo_c;

    // Interés del mes = saldo inicio * tasa (redondeado a centavos)
    const interes_c = Math.round(saldoInicio_c * i);

    // Abono: fijo salvo el último, donde ajustamos para dejar saldo exacto en 0
    const abono_c = (t < N) ? Math.min(A_c_f, saldoInicio_c) : saldoInicio_c;

    const pago_c  = interes_c + abono_c;
    saldo_c       = saldoInicio_c - abono_c; // nuevo saldo

    // Totales
    totI_c += interes_c;
    totA_c += abono_c;
    totP_c += pago_c;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="text-align:center">${t}</td>
      <td>${fmtQtz(saldoInicio_c)}</td>
      <td>${fmtQtz(interes_c)}</td>
      <td>${fmtQtz(abono_c)}</td>
      <td>${fmtQtz(pago_c)}</td>
    `;
    tbody.appendChild(tr);
  }

  // 4) Totales y resumen
  totInt.textContent = fmtQtz(totI_c);
  totAbono.textContent = fmtQtz(totA_c);
  totPago.textContent = fmtQtz(totP_c);

  const tasaTxt = `${tasaP}% mensual`;
 
}

// ====== Limpiar ======
function limpiar() {
  montoEl.value = '';
  tasaEl.value  = '';
  plazoEl.value = '';
  tbody.innerHTML = '';
  totInt.textContent = 'Q 0.00';
  totAbono.textContent = 'Q 0.00';
  totPago.textContent = 'Q 0.00';
  resumenEl.textContent = '';
  resumenEl.className = 'help';
  montoEl.focus();
}

// ====== Eventos ======
btnCal.addEventListener('click', calcularAmortizacion);
btnLimpiar.addEventListener('click', limpiar);



