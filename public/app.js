// Simulación del portal del representante en la portada. No se conecta a nada.
(() => {
  const tarjeta = document.getElementById('demo');
  const total = document.getElementById('demo-total');
  const pagar = document.getElementById('demo-pagar');
  const sello = document.getElementById('demo-sello');
  const casillas = () => [...tarjeta.querySelectorAll('.rubro input')];
  const dinero = (n) => '$' + n.toFixed(2).replace('.', ',');

  function actualizar() {
    const suma = casillas().filter((c) => c.checked && !c.disabled).reduce((s, c) => s + Number(c.value), 0);
    total.textContent = dinero(suma);
    pagar.disabled = suma === 0;
    pagar.textContent = suma === 0 ? 'Elija al menos un valor' : 'Pagar ' + dinero(suma) + ' con Payphone';
  }

  function reiniciar() {
    sello.classList.remove('sello--visible');
    casillas().forEach((c, i) => {
      c.disabled = false;
      c.checked = i < 2;
      c.closest('.rubro').classList.remove('rubro--pagado');
    });
    actualizar();
  }

  tarjeta.addEventListener('change', actualizar);

  pagar.addEventListener('click', () => {
    if (pagar.dataset.estado === 'pagado') {
      delete pagar.dataset.estado;
      return reiniciar();
    }
    casillas().forEach((c) => {
      if (c.checked) c.closest('.rubro').classList.add('rubro--pagado');
      c.disabled = true;
    });
    sello.classList.add('sello--visible');
    total.textContent = dinero(0);
    pagar.dataset.estado = 'pagado';
    pagar.textContent = 'Volver a probar';
  });

  actualizar();
  document.getElementById('anio').textContent = new Date().getFullYear();
})();
