export const modo = { t: matchMedia('(pointer:coarse)').matches ? 'tactil' : 'teclado', mando: 'x' };
const NOM = { x: { a: 'A', b: 'B', x: 'X', y: 'Y' }, p: { a: '✕', b: '○', x: '□', y: '△' }, n: { a: 'B', b: 'A', x: 'Y', y: 'X' } };
export const glifo = q => modo.t === 'tactil' ? '' : modo.t === 'mando' ? NOM[modo.mando][{ usar: 'a', entrar: 'x', mapa: 'y', cerrar: 'b' }[q]] : { usar: 'E', entrar: 'F', mapa: 'M', cerrar: 'Esc' }[q];
const tipo = id => /054c|playstation|dualshock|dualsense|ps[345]|^wireless controller/i.test(id) ? 'p' : /057e|nintendo|switch|joy-?con/i.test(id) ? 'n' : 'x';

export function controles(lienzo, H) {
  const c = { x: 0, y: 0, correr: false, mirar: [0, 0], zoom: 0, salto: false, vista: 0 }, T = {}, joy = { id: null, x: 0, y: 0 }, aro = document.querySelector('#palanca'), pomo = aro.firstElementChild;
  const cambia = t => { if (modo.t === t) return; modo.t = t; document.documentElement.dataset.control = t; H.cambia(); }; document.documentElement.dataset.control = modo.t;
  const escribe = e => e.target.closest?.('input,textarea,select,[contenteditable]');
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.code; if (k === 'Escape') { if (H.cerrar()) e.preventDefault(); return; } if (escribe(e) || !H.vivo()) { if (k === 'KeyM' && !escribe(e) && H.dentro()) H.mapa(); return; }
    if (/^(Key[WASDEFMQ]|Arrow|Space|Shift)/.test(k)) cambia('teclado'); if (/^(Arrow|Space)/.test(k)) e.preventDefault(); if (e.repeat) return; T[k] = true;
    if (k === 'KeyE' || k === 'Enter' && document.activeElement === document.body) H.usar(); if (k === 'KeyF') H.entrar(); if (k === 'KeyM') H.mapa(); if (k === 'Space') c.salto = true;
  });
  addEventListener('keyup', e => { T[e.code] = false; }); const suelta = () => { for (const k in T) T[k] = false; joy.id = null; joy.x = joy.y = 0; dedos.clear(); aro.classList.remove('ver'); }; addEventListener('blur', suelta); c.suelta = () => suelta();
  const dedos = new Map(), R = 54;
  lienzo.addEventListener('contextmenu', e => e.preventDefault());
  lienzo.addEventListener('pointerdown', e => {
    if (!H.vivo()) return; const t = e.pointerType !== 'mouse'; cambia(t ? 'tactil' : 'teclado'); document.activeElement?.blur?.(); try { lienzo.setPointerCapture(e.pointerId); } catch { }
    const d = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, m: 0, t: performance.now(), joy: false }; if (t && e.clientX < innerWidth * 0.45 && joy.id === null) { d.joy = true; joy.id = e.pointerId; aro.style.left = e.clientX + 'px'; aro.style.top = e.clientY + 'px'; } dedos.set(e.pointerId, d);
  });
  lienzo.addEventListener('pointermove', e => {
    const d = dedos.get(e.pointerId); if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; d.m += Math.abs(dx) + Math.abs(dy);
    if (d.joy) { let x = d.x - d.x0, y = d.y - d.y0; const m = Math.hypot(x, y); if (m > R) { x *= R / m; y *= R / m; } if (d.m > 7) aro.classList.add('ver'); pomo.style.transform = `translate(${x}px,${y}px)`; const q = Math.min(1, m / R), z = q < 0.14 ? 0 : (q - 0.14) / 0.86; joy.x = m ? x / Math.min(m, R) * z : 0; joy.y = m ? -y / Math.min(m, R) * z : 0; }
    else if (d.m > 4) { const s = e.pointerType === 'mouse' ? 0.0042 : 0.0062; c.mirar[0] += dx * s; c.mirar[1] += dy * s; }
  });
  const fin = e => { const d = dedos.get(e.pointerId); if (!d) return; dedos.delete(e.pointerId); if (d.joy) { joy.id = null; joy.x = joy.y = 0; aro.classList.remove('ver'); } if (e.type === 'pointerup' && d.m < 9 && performance.now() - d.t < 420) H.toque(d.x, d.y); }; for (const t of ['pointerup', 'pointercancel']) lienzo.addEventListener(t, fin);
  lienzo.addEventListener('wheel', e => { e.preventDefault(); if (H.vivo()) c.zoom += Math.sign(e.deltaY) * Math.min(1.4, Math.abs(e.deltaY) / 70); }, { passive: false });
  addEventListener('gamepadconnected', e => { modo.mando = tipo(e.gamepad.id); H.hayMando(); }); addEventListener('mousemove', e => { if (modo.t === 'mando' && Math.abs(e.movementX) + Math.abs(e.movementY) > 6) { cambia('teclado'); foco(null); } });

  const antes = {}, rep = {}; let sel = null; const foco = e => { sel?.classList.remove('foco'); sel = e; if (e) { e.classList.add('foco'); e.focus?.({ preventScroll: true }); e.scrollIntoView?.({ block: 'nearest', behavior: 'instant' }); } };
  const zona = (x, y) => { const m = Math.hypot(x, y); if (m < 0.18) return [0, 0, 0]; const q = Math.min(1, (m - 0.18) / 0.76); return [x / m * q, y / m * q, q]; };
  const pulso = (id, v, dt) => { if (!v) { rep[id] = 0; return false; } if (!rep[id]) { rep[id] = 0.36; return true; } rep[id] -= dt; if (rep[id] <= 0.0001) { rep[id] = 0.12; return true; } return false; };
  const centro = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r]; };
  function menu(caja, D, hit, ry, dt) {
    const L = [...caja.querySelectorAll('button,a[href],input,select,summary')].filter(e => !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'); if (!L.length) return; if (!sel || !L.includes(sel)) foco(L.find(e => e.matches('[data-primero]')) || L.find(e => !e.matches('.cerrar')) || L[0]);
    if (sel.type === 'range' && (D.l || D.r)) { const p = (+sel.max - +sel.min) / 14 || 1; sel.value = +sel.value + (D.r ? p : -p); sel.dispatchEvent(new Event('input', { bubbles: true })); return; }
    for (const [k, dx, dy] of [['l', -1, 0], ['r', 1, 0], ['u', 0, -1], ['d', 0, 1]]) if (D[k]) { const [x, y] = centro(sel); let b = null, s = 1e9; for (const e of L) { if (e === sel) continue; const [a, d] = centro(e), u = (a - x) * dx + (d - y) * dy, v = Math.abs((a - x) * dy) + Math.abs((d - y) * dx); if (u < 5 || dx && v > u * 1.6 + 20) continue; const q = u + v * (dx ? 2 : 0.6); if (q < s) { s = q; b = e; } } if (b) { foco(b); H.sfx('tic'); } }
    if (ry) { const e = [caja, ...caja.querySelectorAll('*')].find(e => e.scrollHeight - e.clientHeight > 6 && /auto|scroll/.test(getComputedStyle(e).overflowY)); if (e) e.scrollTop += ry * 950 * dt; }
    if (hit.a) { const e = sel; e.click(); if (!e.isConnected) sel = null; } if (hit.b) { H.cerrar(); foco(null); } if (hit.lb || hit.rb) caja.querySelector(hit.rb ? '[data-sig]' : '[data-ant]')?.click();
  }
  c.lee = dt => {
    c.x = (T.KeyD || T.ArrowRight ? 1 : 0) - (T.KeyA || T.ArrowLeft ? 1 : 0); c.y = (T.KeyW || T.ArrowUp ? 1 : 0) - (T.KeyS || T.ArrowDown ? 1 : 0); c.correr = !!(T.ShiftLeft || T.ShiftRight); const m = Math.hypot(c.x, c.y); if (m > 1) { c.x /= m; c.y /= m; } if (joy.id !== null) { c.x = joy.x; c.y = joy.y; c.correr = Math.hypot(joy.x, joy.y) > 0.9; }
    let g = null; try { for (const q of navigator.getGamepads?.() || []) if (q?.connected && (!g || q.buttons.some(b => b.pressed))) g = q; } catch { } if (!g) return;
    const B = i => !!g.buttons[i]?.pressed || (g.buttons[i]?.value || 0) > 0.5, X = i => g.axes[i] || 0, [lx, ly, lm] = zona(X(0), X(1)), [rx, ry, rm] = zona(X(2), X(3)), ahora = { a: B(0), b: B(1), x: B(2), y: B(3), lb: B(4), rb: B(5), st: B(9), se: B(8) }, hit = {}; for (const k in ahora) { hit[k] = ahora[k] && !antes[k]; antes[k] = ahora[k]; }
    if (lm > 0.3 || rm > 0.3 || g.buttons.some(b => b.pressed)) { if (modo.t !== 'mando') { modo.mando = tipo(g.id); cambia('mando'); } } if (modo.t !== 'mando') return;
    const D = { l: pulso('l', B(14) || lx < -0.6, dt), r: pulso('r', B(15) || lx > 0.6, dt), u: pulso('u', B(12) || ly < -0.6, dt), d: pulso('d', B(13) || ly > 0.6, dt) }, caja = H.caja(); if (caja) { menu(caja, D, hit, rm ? ry : 0, dt); return; } if (sel) foco(null); if (!H.vivo()) return;
    if (lm) { c.x = lx; c.y = -ly; c.correr = lm > 0.93 || B(7) || B(10); } if (rm) { c.mirar[0] += rx * rm * dt * 2.9; c.mirar[1] += ry * rm * dt * 1.9; } if (hit.a) { H.usar(); try { g.vibrationActuator?.playEffect?.('dual-rumble', { duration: 70, strongMagnitude: 0.25, weakMagnitude: 0.35 })?.catch?.(() => { }); } catch { } } if (hit.x) H.entrar(); if (hit.b) c.salto = true; if (hit.y || hit.st || hit.se) H.mapa();
  };
  return c;
}
