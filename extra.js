/* Ciclo de la web: avanza con el scroll (como en el panel). */
{
  const sec = document.getElementById('ciclo');
  if (sec) {
    const pasos = [
      ['Búsqueda y ficha', 'Buscá', 'Cada fuente tiene su ficha: dónde está y cómo se accede.'],
      ['Mesa de trabajo', 'Vinculá', 'En la mesa se unen pregunta, hipótesis, fuentes y hallazgo.'],
      ['Pedir en sala', 'Pedí', 'Desde la ficha. Te llega un código para el locker del 5.º piso.'],
      ['Perfil · en la sala', 'Trabajá', 'En el piso, con el material y el equipo.'],
      ['Investigación publicada', 'Publicá', 'Se suma al archivo y otros la continúan.']
    ];
    const nodos = [...sec.querySelectorAll('.x-nodo')], imgs = [...sec.querySelectorAll('.x-capturas img')];
    const N = sec.querySelector('#cicloN'), C = sec.querySelector('#cicloCap'), T = sec.querySelector('#cicloT');
    let actual = -1, pend = false;
    const pintar = () => {
      pend = false;
      const r = sec.getBoundingClientRect(), largo = sec.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, largo)));
      sec.style.setProperty('--p', (p * 100).toFixed(1));
      const i = Math.min(4, Math.floor(p * 5));
      if (i === actual) return;
      actual = i;
      nodos.forEach((n, j) => { n.classList.toggle('on', j === i); n.classList.toggle('hecho', j < i); });
      imgs.forEach((im, j) => im.classList.toggle('on', j === i));
      N.textContent = `0${i + 1} / 05`;
      C.textContent = pasos[i][0];
      T.innerHTML = `<b>${pasos[i][1]}</b> · ${pasos[i][2]}`;
    };
    addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(pintar); } }, { passive: true });
    addEventListener('resize', pintar);
    pintar();
  }
}
