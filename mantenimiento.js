(function () {
  const MODO_MANTENIMIENTO = true; // true = toda la web en mantenimiento | false = web normal

  if (!MODO_MANTENIMIENTO) return;

  document.title = 'Mantenimiento | Córdoba Racing Team';

  const activarPantallaMantenimiento = () => {
    if (document.getElementById('crt-maintenance-overlay')) return;

    document.documentElement.style.overflow = 'hidden';
    if (document.body) {
      document.body.style.overflow = 'hidden';
    }

    const overlay = document.createElement('div');
    overlay.id = 'crt-maintenance-overlay';
    overlay.className = 'fixed inset-0 z-[9999] bg-[#fafafa] text-[#1c1c1e] flex items-center justify-center p-6 font-sans antialiased';
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.zIndex = '99999';
    overlay.style.backgroundColor = '#fafafa';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.padding = '1.5rem';

    overlay.innerHTML = `
      <div class="max-w-lg w-full bg-white border border-[#e5e5ea] rounded-2xl p-8 sm:p-10 text-center shadow-sm" style="max-width: 32rem; width: 100%; background: #ffffff; border: 1px solid #e5e5ea; border-radius: 1rem; padding: 2.5rem; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.06);">
        <p class="text-xs uppercase tracking-[0.25em] text-[#1a8a44] font-mono font-bold mb-3" style="font-size: 0.75rem; letter-spacing: 0.2em; color: #1a8a44; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase;">
          Córdoba Racing Team
        </p>
        <h1 class="text-3xl sm:text-4xl font-light text-[#111111] mb-4" style="font-size: 2rem; font-weight: 300; color: #111111; margin-bottom: 1rem;">
          Web en <span class="italic font-serif text-[#1a8a44]" style="font-style: italic; color: #1a8a44;">mantenimiento</span>
        </h1>
        <p class="text-sm text-[#6e6e73] font-light leading-relaxed mb-6" style="font-size: 0.95rem; color: #6e6e73; font-weight: 300; line-height: 1.6; margin-bottom: 1.5rem;">
          Estamos aplicando mejoras y actualizaciones en toda la plataforma. Volveremos a estar operativos muy pronto.
        </p>
        <div class="text-xs font-mono text-[#1c1c1e] bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl py-3 px-4" style="font-size: 0.75rem; color: #1c1c1e; background: #f5f5f7; border: 1px solid #e5e5ea; border-radius: 0.75rem; padding: 0.75rem 1rem;">
          Estado: Actualización en curso
        </div>
      </div>
    `;

    (document.body || document.documentElement).appendChild(overlay);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', activarPantallaMantenimiento);
  } else {
    activarPantallaMantenimiento();
  }
})();
