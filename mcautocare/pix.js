// MC AutoCare: Pix estático no padrão do Banco Central (BR Code / "copia e cola") com o valor do pedido.
// Gera o texto do Pix aqui mesmo; o QR Code é desenhado pela biblioteca qrcode-generator (carregada só quando precisa).
window.MCPix = (() => {
  const campo = (id, v) => id + String(v.length).padStart(2, '0') + v;
  const limpa = (s, max) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim().slice(0, max);
  const crc16 = s => {
    let c = 0xffff;
    for (let i = 0; i < s.length; i++) {
      c ^= s.charCodeAt(i) << 8;
      for (let b = 0; b < 8; b++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
    }
    return c.toString(16).toUpperCase().padStart(4, '0');
  };
  /** Texto do Pix copia e cola. txid: até 25 letras/números (identifica o pedido no extrato). */
  function codigo({ chave, nome, cidade, valor, txid }) {
    const conta = campo('00', 'br.gov.bcb.pix') + campo('01', String(chave).trim());
    const v = +valor > 0 ? campo('54', (+valor).toFixed(2)) : '';
    const ref = campo('05', (String(txid || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 25)) || '***');
    const base = campo('00', '01') + campo('26', conta) + campo('52', '0000') + campo('53', '986') + v + campo('58', 'BR') +
      campo('59', limpa(nome, 25) || 'MC LAVAGEM') + campo('60', limpa(cidade, 15) || 'SERTAOZINHO') + campo('62', ref) + '6304';
    return base + crc16(base);
  }
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const R = v => (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  /** Bloco com QR Code, copia e cola e chave. Depois de pôr no DOM, chame MCPix.monta(el). */
  function html(o) {
    const cod = codigo(o);
    return `<div class="pix" data-pix="${esc(cod)}" style="background:#0f1218;border:1px solid #1d6b45;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;width:100%;text-align:left">
  <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><b style="font-size:16px">Pagar com Pix</b><b style="font-size:18px;color:#86efac">${R(o.valor)}</b></div>
  <div class="pix-qr" style="align-self:center;background:#fff;border-radius:12px;padding:10px;width:220px;height:220px;display:grid;place-items:center;color:#334155;font-size:13px">Gerando QR Code…</div>
  <p style="color:#8a96ab;font-size:13px;line-height:1.45;text-align:center">Abre o app do banco, escolhe <b style="color:#e8edf5">Pix › Ler QR Code</b> ou usa o <b style="color:#e8edf5">copia e cola</b>. O valor já vem preenchido.</p>
  <button type="button" class="pix-copia" style="border:none;border-radius:12px;padding:14px;font:inherit;font-weight:800;background:#22c55e;color:#052e16;cursor:pointer;min-height:50px">Copiar Pix copia e cola</button>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;background:#171b24;border:1px solid #242a37;border-radius:12px;padding:10px 12px">
    <span style="min-width:0"><small style="display:block;color:#8a96ab;font-size:11.5px">Chave Pix (aleatória)</small><span style="font-size:13px;word-break:break-all">${esc(o.chave)}</span></span>
    <button type="button" class="pix-chave" style="flex:none;border:1px solid #242a37;border-radius:10px;padding:8px 12px;background:none;color:#8bbcf5;font:inherit;font-size:13px;font-weight:700;cursor:pointer;min-height:40px">Copiar</button>
  </div>
</div>`;
  }
  let lib;
  const carregaLib = () => lib || (lib = new Promise((ok, erro) => {
    if (window.qrcode) return ok(window.qrcode);
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
    s.onload = () => ok(window.qrcode); s.onerror = erro;
    document.head.appendChild(s);
  }));
  async function copia(txt, btn, rotulo) {
    try { await navigator.clipboard.writeText(txt); }
    catch (e) { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
    btn.textContent = 'Copiado ✔'; setTimeout(() => { btn.textContent = rotulo; }, 2200);
  }
  function monta(root, chave) {
    (root.matches && root.matches('.pix') ? [root] : root.querySelectorAll('.pix')).forEach(el => {
      const cod = el.dataset.pix, qr = el.querySelector('.pix-qr');
      el.querySelector('.pix-copia').onclick = e => copia(cod, e.currentTarget, 'Copiar Pix copia e cola');
      el.querySelector('.pix-chave').onclick = e => copia(chave, e.currentTarget, 'Copiar');
      carregaLib().then(q => {
        const c = q(0, 'M'); c.addData(cod); c.make();
        qr.innerHTML = c.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
        const svg = qr.querySelector('svg'); if (svg) { svg.setAttribute('width', '200'); svg.setAttribute('height', '200'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR Code do Pix'); }
      }).catch(() => { qr.textContent = 'Não deu pra desenhar o QR Code. Usa o copia e cola abaixo.'; });
    });
  }
  return { codigo, html, monta };
})();
