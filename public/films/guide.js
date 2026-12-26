/* Rehber: elini hedefe uzatan aslan yavrusu. Yalnız site--* filmlerinde yüklenir.
   T: [zaman, x, y, sola mı bakar]; CL: tıklama anları; end: sahneden çekildiği an */
const BLUE = '#2563eb', LINE = '#ffffff24', WIN = 'background:#0c1424;box-shadow:0 0 0 2px var(--line),0 24px 60px var(--shade);border-radius:18px;overflow:hidden'
const txt = (p, x, y, fs, s, o = {}) => add(p, { x, y, ...o, css: `font-size:${fs}px;font-weight:700;white-space:nowrap;${o.css || ''}`, t: s })
const btn = (p, x, y, w, h, s, o = {}) => add(p, { x, y, w, h, ...o, css: `display:flex;align-items:center;justify-content:center;border-radius:14px;font-size:${o.fs || 28}px;font-weight:700;white-space:nowrap;${o.bg ? `background:${o.bg};` : `box-shadow:inset 0 0 0 2px ${LINE};`}${o.css || ''}`, t: s })
const win = p => add(p, { x: 90, y: 40, w: 1740, h: 640, css: WIN })
const LION = `<svg viewBox="0 0 300 300" width="300" height="300" style="overflow:visible">
<circle class="rg" cx="20" cy="20" r="20" fill="none" stroke="#fff" stroke-width="8"/>
<g class="tl"><path d="M236 250q52-4 46-50" fill="none" stroke="#f6b65a" stroke-width="15" stroke-linecap="round"/><circle cx="282" cy="192" r="17" fill="#ffd23f"/></g>
<ellipse cx="194" cy="240" rx="54" ry="48" fill="#f6b65a"/><ellipse cx="194" cy="248" rx="32" ry="34" fill="#ffe9c7"/>
<path d="M160 218Q86 190 52 70" fill="none" stroke="#f6b65a" stroke-width="28" stroke-linecap="round"/>
<g><ellipse cx="46" cy="60" rx="25" ry="23" fill="#f6b65a"/><path d="M42 50L22 20" stroke="#f6b65a" stroke-width="17" stroke-linecap="round"/><path d="M59 50l8-9" stroke="#f6b65a" stroke-width="13" stroke-linecap="round"/><ellipse cx="48" cy="64" rx="11" ry="9" fill="#ff9d8a"/></g>
<g fill="#f2a900"><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(0 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(26 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(51 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(77 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(103 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(129 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(154 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(180 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(206 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(231 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(257 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(283 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(309 194 132)"/><ellipse cx="194" cy="58" rx="20" ry="31" transform="rotate(334 194 132)"/></g><g fill="#ffd23f"><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(13 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(39 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(64 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(90 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(116 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(142 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(167 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(193 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(219 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(244 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(270 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(296 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(322 194 132)"/><ellipse cx="194" cy="70" rx="19" ry="29" transform="rotate(347 194 132)"/></g>
<g fill="#f6b65a"><circle cx="136" cy="82" r="22"/><circle cx="252" cy="82" r="22"/></g><g fill="#ff9d8a"><circle cx="137" cy="84" r="11"/><circle cx="251" cy="84" r="11"/></g>
<ellipse cx="194" cy="136" rx="67" ry="61" fill="#f6b65a"/>
<g class="ey"><g fill="#fff"><ellipse cx="166" cy="128" rx="20" ry="23"/><ellipse cx="222" cy="128" rx="20" ry="23"/></g><g fill="#2f8cff"><circle cx="163" cy="129" r="15"/><circle cx="219" cy="129" r="15"/></g><g fill="#0d1b33"><circle cx="162" cy="129" r="8"/><circle cx="218" cy="129" r="8"/></g><g fill="#fff"><circle cx="157" cy="122" r="5.5"/><circle cx="213" cy="122" r="5.5"/></g></g>
<path d="M150 100q12-9 26-3M212 97q14-6 26 3" fill="none" stroke="#dd8f35" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="194" cy="166" rx="30" ry="21" fill="#ffe9c7"/><path d="M183 152h22q2 10-11 15-13-5-11-15z" fill="#7a3f2a"/><path d="M194 166v6m0 0q-9 10-18 2m18-2q9 10 18 2" fill="none" stroke="#7a3f2a" stroke-width="4.5" stroke-linecap="round"/><path d="M187 177q7 10 14 0z" fill="#ff7d7d"/>
<g fill="#ff9d8a" opacity=".55"><circle cx="146" cy="160" r="10"/><circle cx="242" cy="160" r="10"/></g>
<g fill="#f6b65a" stroke="#dd8f35" stroke-width="3"><ellipse cx="170" cy="284" rx="23" ry="14"/><ellipse cx="218" cy="284" rx="23" ry="14"/></g></svg>`
function guide(T, CL, end) {
const top_ = S(0, end, 'fade'); CUE.push(...CL.map(c => ['ding', c, 84, .05]))
add(top_, { x: 0, y: 0, w: 300, h: 300, t: LION, css: 'transform-origin:20px 20px', fn: n => {
  let i = 0; while (i < T.length - 1 && t >= T[i + 1][0]) i++
  const p = T[i], u = T[i + 1] || p, m = u === p ? 0 : inOut(clamp((t - p[0]) / (u[0] - p[0]))), c = CL.find(k => t >= k - .15 && t < k + .6), k = c == null ? 0 : t - c
  const press = c == null ? 0 : Math.max(0, 1 - Math.abs(k) / .15) * 12, bob = Math.sin(t * 3) * 5 * (c == null ? 1 : 0), flip = (m > .5 ? u : p)[3] ? -1 : 1
  n.style.transform = `translate(${lerp(p[1], u[1], m) - 20 - press * flip}px,${lerp(p[2], u[2], m) - 20 + bob - press}px) scale(${.92 * flip},.92)`
  css($('.rg', n), { opacity: c != null && k > 0 ? 1 - k / .6 : 0, transform: `scale(${1 + Math.max(0, k) * 5})`, transformOrigin: '20px 20px' })
  $('.ey', n).style.transform = t % 3.7 < .13 ? 'translateY(116px) scaleY(.1)' : ''
  css($('.tl', n), { transform: `rotate(${Math.sin(t * 5) * 9}deg)`, transformOrigin: '236px 250px' })
} })
}
