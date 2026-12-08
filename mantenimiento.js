(function () {
  const MODO_MANTENIMIENTO = true; // true = toda la web en mantenimiento | false = web normal

  if (!MODO_MANTENIMIENTO) return;

  const renderMaintenance = () => {
    document.open();
    document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Mantenimiento | Córdoba Racing Team</title>
        <script src="https://cdn.tailwindcss.com"><\/script>
        <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  brand: {
                    black: '#111111',
                    dark: '#1c1c1e',
                    muted: '#6e6e73',
                    light: '#f5f5f7',
                    border: '#e5e5ea',
                    green: '#1a8a44'
                  }
                },
                fontFamily: {
                  sans: ['Plus Jakarta Sans', 'sans-serif'],
                  serif: ['Newsreader', 'serif'],
                  mono: ['Space Mono', 'monospace']
                }
              }
            }
          };
        <\/script>
      </head>
      <body class="bg-[#fafafa] text-brand-dark min-h-screen flex items-center justify-center p-6 font-sans antialiased">
        <div class="max-w-lg w-full bg-white border border-brand-border rounded-2xl p-8 sm:p-10 text-center shadow-sm">
          <p class="text-xs uppercase tracking-[0.25em] text-brand-green font-mono font-bold mb-3">
            Córdoba Racing Team
          </p>
          <h1 class="text-3xl sm:text-4xl font-light text-brand-black mb-4">
            Web en <span class="italic font-serif text-brand-green">mantenimiento</span>
          </h1>
          <p class="text-sm text-brand-muted font-light leading-relaxed mb-6">
            Estamos aplicando mejoras y actualizaciones en toda la plataforma. Volveremos a estar operativos muy pronto.
          </p>
          <div class="text-xs font-mono text-brand-dark bg-brand-light border border-brand-border rounded-xl py-3 px-4">
            Estado: Actualización en curso
          </div>
        </div>
      </body>
      </html>
    `);
    document.close();
  };

  renderMaintenance();
})();
