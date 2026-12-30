(() => {
  const secao = document.querySelector("#contato");
  const bg = secao?.querySelector(".contato-bg");
  console.log({ secao, bg, anim: getComputedStyle(bg).animationName });

  let n = 0;
  const onScroll = () => {
    n++;
    const r = secao.getBoundingClientRect();
    const y = ((window.innerHeight - r.top) / (window.innerHeight + r.height) - 0.5) * 180;
    bg.style.setProperty("transform", `translate3d(0, ${y.toFixed(1)}px, 0)`, "important");
    if (n % 10 === 1) console.log("scroll #" + n, "y =", y.toFixed(1));
  };

  window.addEventListener("scroll", onScroll, { passive: true, capture: true });
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  onScroll();
})();

 // cola o menu no topo com rolagem suave

        const header = document.getElementById('header');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;

            // 1. Alterna entre transparente (topo) e fundo sólido (fora do topo)
            if (currentScrollY > 10) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }

            // 2. Controla o aparecimento (rolagem p/ cima) e ocultação (rolagem p/ baixo)
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                // Rolando para baixo: esconde
                header.classList.add('header-hidden');
            } else {
                // Rolando para cima: exibe
                header.classList.remove('header-hidden');
            }

            lastScrollY = currentScrollY;
        });
        // MENU MOBILE E OVERLAY
        const abrirMenu = document.getElementById('abrirMenu');
        const menuMobile = document.getElementById('menuMobile');
        const overlay = document.getElementById('overlay');

        if (abrirMenu && menuMobile && overlay) {
            // BOTÃO HAMBURGUER (ABRE E FECHA)
            abrirMenu.addEventListener('click', function () {
                menuMobile.classList.toggle('active');
                overlay.classList.toggle('active');
                abrirMenu.classList.toggle('active');
            });

            // FECHAR AO CLICAR NO OVERLAY
            overlay.addEventListener('click', function () {
                menuMobile.classList.remove('active');
                overlay.classList.remove('active');
                abrirMenu.classList.remove('active');
            });

            // FECHAR AO CLICAR NOS LINKS E ROLAR ATÉ A SEÇÃO
            const linksMenu = menuMobile.querySelectorAll('a');
            linksMenu.forEach(function (link) {
                link.addEventListener('click', function (e) {
                    const href = this.getAttribute('href');

                    // Fecha o menu
                    menuMobile.classList.remove('active');
                    overlay.classList.remove('active');
                    abrirMenu.classList.remove('active');

                    // Rolagem suave se for âncora válida
                    if (href && href.startsWith('#') && href !== '#') {
                        const secao = document.querySelector(href);
                        if (secao) {
                            e.preventDefault();
                            secao.scrollIntoView({
                                behavior: 'smooth'
                            });
                        }
                    }
                });
            });
        }

        // SUBMENU MOBILE (SE EXISTIR)
        const dropMobile = document.querySelector('.drop-mobile > a');
        if (dropMobile) {
            dropMobile.addEventListener('click', function (e) {
                e.preventDefault();
                this.parentElement.classList.toggle('active');
            });
        }

       

        /*Rolagem suave*/

        document.querySelectorAll('.link-suave').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault(); // Impede o salto brusco padrão do HTML

                const id = this.getAttribute('href'); // Pega o '#sobre'
                const target = document.querySelector(id);

                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });

// Animação de numeros de autoridade 
document.addEventListener("DOMContentLoaded", () => {
    const secaoNumeros = document.querySelector(".numeros");
    const contadores = document.querySelectorAll(".numeros .wrap b");

    if (!secaoNumeros || contadores.length === 0) return;

    const animarContador = (elemento, duracao = 2000) => {
        const textoOriginal = elemento.textContent.trim();
        const match = textoOriginal.match(/^(\d+)(.*)$/);

        if (!match) return;

        const valorFinal = parseInt(match[1], 10);
        const sufixo = match[2]; // Ex: " mil", " milhões" ou ""
        const inicio = performance.now();

        const atualizar = (agora) => {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            // Curva ease-out para desacelerar suavemente no final
            const easeOut = 1 - Math.pow(1 - progresso, 3);
            const valorAtual = Math.floor(easeOut * valorFinal);

            elemento.textContent = valorAtual + sufixo;

            if (progresso < 1) {
                requestAnimationFrame(atualizar);
            } else {
                elemento.textContent = valorFinal + sufixo;
            }
        };

        requestAnimationFrame(atualizar);
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                contadores.forEach((b) => animarContador(b, 2000));
                obs.unobserve(entry.target); // Garante que anime apenas uma vez
            }
        });
    }, { threshold: 0.3 });

    observer.observe(secaoNumeros);
});

  /* CONTROLE DE ROLAGEM AUTOMÁTICA SUAVE */
            const velocidade = 0.3; // Ajuste aqui: 0.3 (bem devagar), 0.5 (suave), 1 (mais rápido)
            let isDragging = false;
            let isTouching = false;
            let isHovering = false;
            let isButtonScrolling = false;
            let scrollAcumulado = 0;
            let buttonTimeout;

            function autoScroll() {
                if (!isDragging && !isTouching && !isHovering && !isButtonScrolling) {
                    scrollAcumulado += velocidade;

                    if (scrollAcumulado >= 1) {
                        const pixels = Math.floor(scrollAcumulado);
                        ultraSlider.scrollLeft += pixels;
                        scrollAcumulado -= pixels;

                        // Quando chegar ao final, volta suavemente para o começo
                        if (ultraSlider.scrollLeft + ultraSlider.clientWidth >= ultraSlider.scrollWidth - 1) {
                            ultraSlider.scrollLeft = 0;
                        }
                    }
                }
                requestAnimationFrame(autoScroll);
            }
