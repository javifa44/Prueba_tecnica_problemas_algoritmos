  const input = document.getElementById('num');
    const btn = document.getElementById('btncalcular');
    const salida = document.getElementById('resultado');

    // aca hacemos una validacion para que unicamente hayan numeros positivos
    function esEnteroNoNegativo(cadena) {
      return /^\d+$/.test(cadena);
    }

    // Factorial la variable para datos mas grandes BigInt
    function factorialBigInt(nBig) {
      if (nBig === 0n || nBig === 1n) return 1n;
      let r = 1n;
      for (let i = 2n; i <= nBig; i++)
         r *= i;
      return r;
    }

   
    function factoresComoTexto(raw, separador = ".") {
      const nBig = BigInt(raw);
      if (nBig === 0n || nBig === 1n) return "1";

      const LIMite = 200n; // mostramos todos los numeros hasta 200; luego se abrevia
      if (nBig <= LIMite) {
        const partes = [];
        for (let i = 1n; i <= nBig; i++) partes.push(i.toString());
        return partes.join(separador);
      } else {
        return `1${separador}2${separador}3${separador}…${separador}${nBig}`;
      }
    }

    function calcular() {
      const entrada = input.value.trim();

      //hacemos una validacion y si se cumple imprimimos el error
      if (!esEnteroNoNegativo(entrada)) {
        salida.innerHTML = '<span class="error">Ingresa un entero ≥ 0 (sin signos, puntos ni espacios).</span>';
        return;
      }

      const nBig = BigInt(entrada);

      // hacemos el calculo
      const res = factorialBigInt(nBig);

      // separamos por puntos cada numero
      const factors = factoresComoTexto(entrada, ".");

      // imprimimos resultados
      salida.textContent = `${entrada}! = ${factors} = ${res.toString()}`;
    }

    btn.addEventListener('click', calcular);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') calcular(); });