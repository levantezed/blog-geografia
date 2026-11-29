/* Rosa-dos-Ventos — JavaScript mínimo (menu no celular, barra de leitura e ano do rodapé) */
(function () {
  // Menu em telas pequenas
  var btn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      btn.setAttribute('aria-expanded', aberto);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', false); }
    });
  }

  // Barra de progresso de leitura (só existe nas páginas de artigo)
  var barra = document.querySelector('.progresso');
  if (barra) {
    var atualizar = function () {
      var h = document.documentElement;
      var total = h.scrollHeight - h.clientHeight;
      barra.style.width = (total > 0 ? (h.scrollTop / total) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', atualizar, { passive: true });
    atualizar();
  }

  // Ano do rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
