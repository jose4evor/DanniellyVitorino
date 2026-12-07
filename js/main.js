/**
 * VITORINO SAÚDE & VITORINO ODONTOLOGIA — SCRIPT PRINCIPAL (ES6+)
 * Implementa todos os requisitos interativos e de acessibilidade do Briefing v2.2
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. CABEÇALHO E MENU MOBILE ACESSÍVEL (Seções 4, 5 e 11)
     ========================================================================== */
  const siteHeader = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#main-nav');

  if (siteHeader) {
    window.addEventListener(
      'scroll',
      function () {
        if (window.scrollY > 16) {
          siteHeader.classList.add('is-scrolled');
        } else {
          siteHeader.classList.remove('is-scrolled');
        }
      },
      { passive: true }
    );
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mainNav.classList.toggle('is-open', !isExpanded);
      const labelSpan = menuToggle.querySelector('.menu-toggle__label');
      if (labelSpan) {
        labelSpan.textContent = !isExpanded ? 'Fechar' : 'Menu';
      }
    });

    // Fechar ao clicar em um link âncora no mobile
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 820) {
          menuToggle.setAttribute('aria-expanded', 'false');
          mainNav.classList.remove('is-open');
          const labelSpan = menuToggle.querySelector('.menu-toggle__label');
          if (labelSpan) labelSpan.textContent = 'Menu';
        }
      });
    });

    // Submenu acessível de "Atendimento odontológico" (Seção 7.3)
    const dropdownItems = mainNav.querySelectorAll('.nav-item--dropdown');
    dropdownItems.forEach(function (item) {
      const trigger = item.querySelector('.nav-dropdown-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
    });

    document.addEventListener('click', function (event) {
      dropdownItems.forEach(function (item) {
        if (!item.contains(event.target)) {
          item.classList.remove('is-open');
          const trigger = item.querySelector('.nav-dropdown-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Fechar com tecla Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        dropdownItems.forEach(function (item) {
          item.classList.remove('is-open');
          const trigger = item.querySelector('.nav-dropdown-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
        if (mainNav.classList.contains('is-open')) {
          menuToggle.setAttribute('aria-expanded', 'false');
          mainNav.classList.remove('is-open');
          const labelSpan = menuToggle.querySelector('.menu-toggle__label');
          if (labelSpan) labelSpan.textContent = 'Menu';
          menuToggle.focus();
        }
      }
    });
  }

  /* ==========================================================================
     2. ABERTURA IMERSIVA EM TELA CHEIA — ROLETA + FUNDOS POR ÁREA LIGADOS À ROLAGEM
     Sequência: Saúde → Odontologia → Fisioterapia → Fonoaudiologia → Psicologia → Estética
     ========================================================================== */
  const heroTrack = document.querySelector('#abertura-vitorino');
  const rouletteList = document.querySelector('#roulette-list');
  const rouletteWindow = document.querySelector('.roulette-window');
  const rouletteItems = document.querySelectorAll('.roulette-item');
  const roulettePills = document.querySelectorAll('.roulette-pill');
  const heroBgSlides = document.querySelectorAll('.hero-bg-slide');
  const prevBtn = document.querySelector('#roulette-prev');
  const nextBtn = document.querySelector('#roulette-next');
  const motionToggleBtn = document.querySelector('#motion-toggle-btn');
  const heroAreaBadge = document.querySelector('#hero-area-badge');
  const heroAreaBadgeText = document.querySelector('#hero-area-badge-text');
  const heroStepCounter = document.querySelector('#hero-step-counter');
  const heroCaptionWrap = document.querySelector('.hero-dynamic-caption');
  const heroAreaTitle = document.querySelector('#hero-area-title');
  const heroAreaDesc = document.querySelector('#hero-area-desc');
  const heroProgressFill = document.querySelector('#hero-progress-fill');

  const areaDescriptions = [
    {
      name: 'Saúde',
      badge: 'Vitorino Saúde · Marca institucional',
      badgeClass: 'area-badge--saude',
      title: 'Um propósito de cuidado integral, centrado em cada paciente.',
      desc: 'Nossa atuação assistencial atual acontece pela <strong>Vitorino Odontologia</strong> em Brasília, DF e entorno, conduzida pela Dra. Danielly Vitorino — Dra. HospitalLAR (CRO-DF 14.465).'
    },
    {
      name: 'Odontologia',
      badge: 'Vitorino Odontologia · Atuação atual',
      badgeClass: 'area-badge--odonto',
      title: 'Odontologia para pacientes que precisam de cuidado além do consultório.',
      desc: 'Atendimento odontológico planejado em casa, no hospital, em Home Care e em ILPIs, em Brasília, DF e entorno, conforme avaliação individual e contexto assistencial.'
    },
    {
      name: 'Fisioterapia',
      badge: 'Vitorino Saúde · Visão em construção',
      badgeClass: 'area-badge--lavender',
      title: 'Reabilitação e cuidado em movimento integrados à rotina do paciente.',
      desc: 'Frente em planejamento na visão futura da <strong>Vitorino Saúde</strong>. Hoje, nossa atuação clínica em operação acontece exclusivamente pela Vitorino Odontologia.'
    },
    {
      name: 'Fonoaudiologia',
      badge: 'Vitorino Saúde · Visão em construção',
      badgeClass: 'area-badge--lavender',
      title: 'Comunicação, deglutição e qualidade de vida na jornada de cuidado.',
      desc: 'Frente em planejamento na visão futura da <strong>Vitorino Saúde</strong>. Atualmente dialogamos com fonoaudiólogos parceiros por meio da Vitorino Odontologia.'
    },
    {
      name: 'Psicologia',
      badge: 'Vitorino Saúde · Visão em construção',
      badgeClass: 'area-badge--lavender',
      title: 'Escuta qualificada, acolhimento emocional e suporte à família.',
      desc: 'Frente em planejamento na visão futura da <strong>Vitorino Saúde</strong>, orientando nosso propósito de enxergar a pessoa em sua totalidade.'
    },
    {
      name: 'Estética',
      badge: 'Vitorino Saúde · Visão em construção',
      badgeClass: 'area-badge--lavender',
      title: 'Bem-estar, autoestima e cuidado humanizado em cada fase da vida.',
      desc: 'Frente em planejamento na visão futura da <strong>Vitorino Saúde</strong>. Novas áreas assistenciais serão anunciadas quando estiverem formalmente estruturadas.'
    }
  ];

  let currentIndex = -1;
  const totalItems = rouletteItems.length;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isStaticMode = prefersReducedMotion.matches;
  let captionTimer = null;

  function centerRouletteOn(index) {
    if (!rouletteList || totalItems === 0) return;
    const itemHeight = rouletteItems[0].offsetHeight || 72;
    const windowHeight = rouletteWindow ? rouletteWindow.offsetHeight : itemHeight * 3;
    const centerOffset = Math.round((windowHeight - itemHeight) / 2) - index * itemHeight;
    rouletteList.style.transform = 'translateY(' + centerOffset + 'px)';
  }

  function updateRouletteView(index, animateCaption) {
    if (!rouletteList || totalItems === 0) return;
    const clampedIndex = Math.max(0, Math.min(totalItems - 1, index));
    const hasChanged = clampedIndex !== currentIndex;
    currentIndex = clampedIndex;

    centerRouletteOn(clampedIndex);

    rouletteItems.forEach(function (item, idx) {
      item.classList.remove('is-active', 'is-adjacent');
      if (idx === clampedIndex) {
        item.classList.add('is-active');
      } else if (Math.abs(idx - clampedIndex) === 1) {
        item.classList.add('is-adjacent');
      }
    });

    // Sincronizar fundo fotográfico em tela cheia com crossfade suave
    heroBgSlides.forEach(function (slide, idx) {
      slide.classList.toggle('is-active', idx === clampedIndex);
    });

    roulettePills.forEach(function (pill, idx) {
      pill.setAttribute('aria-pressed', String(idx === clampedIndex));
    });

    if (heroStepCounter) {
      heroStepCounter.textContent = '0' + (clampedIndex + 1) + ' / 0' + totalItems;
    }

    const area = areaDescriptions[clampedIndex];
    if (area) {
      if (heroAreaBadge) {
        heroAreaBadge.classList.remove('area-badge--saude', 'area-badge--odonto', 'area-badge--lavender');
        heroAreaBadge.classList.add(area.badgeClass);
      }
      if (heroAreaBadgeText) {
        heroAreaBadgeText.textContent = area.badge;
      }

      if (hasChanged && animateCaption && heroCaptionWrap && !isStaticMode) {
        heroCaptionWrap.classList.add('is-updating');
        clearTimeout(captionTimer);
        captionTimer = setTimeout(function () {
          if (heroAreaTitle) heroAreaTitle.textContent = area.title;
          if (heroAreaDesc) heroAreaDesc.innerHTML = area.desc;
          heroCaptionWrap.classList.remove('is-updating');
        }, 120);
      } else {
        if (heroAreaTitle) heroAreaTitle.textContent = area.title;
        if (heroAreaDesc) heroAreaDesc.innerHTML = area.desc;
      }
    }

    if (heroProgressFill && isStaticMode) {
      heroProgressFill.style.width = ((clampedIndex + 1) / totalItems) * 100 + '%';
    }
  }

  function scrollToAreaIndex(targetIndex) {
    const clamped = Math.max(0, Math.min(totalItems - 1, targetIndex));
    if (isStaticMode || !heroTrack) {
      updateRouletteView(clamped, true);
      return;
    }
    const trackTop = heroTrack.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(0, heroTrack.offsetHeight - window.innerHeight);
    if (scrollableDistance <= 0) {
      updateRouletteView(clamped, true);
      return;
    }
    const targetProgress = (clamped + 0.35) / totalItems;
    const targetY = trackTop + Math.min(scrollableDistance, Math.max(0, targetProgress * scrollableDistance));
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  function applyStaticModeState() {
    if (!heroTrack) return;
    heroTrack.classList.toggle('is-static-mode', isStaticMode);
    if (motionToggleBtn) {
      motionToggleBtn.textContent = isStaticMode ? 'Ativar rolagem' : 'Versão estática';
      motionToggleBtn.setAttribute('aria-pressed', String(isStaticMode));
    }
    updateRouletteView(Math.max(0, currentIndex), false);
  }

  if (heroTrack && rouletteList && totalItems > 0) {
    applyStaticModeState();
    updateRouletteView(0, false);

    // Sincronização contínua com o scroll (mouse, trackpad e toque)
    window.addEventListener(
      'scroll',
      function () {
        if (isStaticMode) return;
        const rect = heroTrack.getBoundingClientRect();
        const scrollableDistance = heroTrack.offsetHeight - window.innerHeight;
        if (scrollableDistance <= 0) return;

        const scrolled = -rect.top;
        const clampedProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));

        if (heroProgressFill) {
          const minSegment = 100 / totalItems;
          const widthPct = minSegment + clampedProgress * (100 - minSegment);
          heroProgressFill.style.width = widthPct.toFixed(2) + '%';
        }

        if (scrolled <= 0) {
          if (currentIndex !== 0) updateRouletteView(0, true);
        } else if (scrolled >= scrollableDistance) {
          if (currentIndex !== totalItems - 1) updateRouletteView(totalItems - 1, true);
        } else {
          const targetIndex = Math.min(
            totalItems - 1,
            Math.floor(clampedProgress * totalItems)
          );
          if (targetIndex !== currentIndex) {
            updateRouletteView(targetIndex, true);
          }
        }
      },
      { passive: true }
    );

    // Recalcular centralização ao redimensionar a tela
    window.addEventListener(
      'resize',
      function () {
        centerRouletteOn(Math.max(0, currentIndex));
      },
      { passive: true }
    );

    // Interação direta pelas pílulas de área
    roulettePills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        const idx = parseInt(pill.getAttribute('data-index') || '0', 10);
        scrollToAreaIndex(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        scrollToAreaIndex(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        scrollToAreaIndex(currentIndex + 1);
      });
    }

    // Navegação por setas do teclado dentro da composição da abertura
    const rouletteStage = document.querySelector('.roulette-composition');
    if (rouletteStage) {
      rouletteStage.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          scrollToAreaIndex(currentIndex + 1);
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          scrollToAreaIndex(currentIndex - 1);
        }
      });
    }

    // Alternância manual de movimento reduzido / versão estática
    if (motionToggleBtn) {
      motionToggleBtn.addEventListener('click', function () {
        isStaticMode = !isStaticMode;
        applyStaticModeState();
      });
    }

    prefersReducedMotion.addEventListener('change', function (e) {
      isStaticMode = e.matches;
      applyStaticModeState();
    });
  }

  /* ==========================================================================
     3. ENTRADAS POR INTENÇÃO E PREENCHIMENTO CONTEXTUAL (Seção 6.7)
     ========================================================================== */
  const intentLinks = document.querySelectorAll('[data-select-intent]');
  const relationSelect = document.querySelector('#contato-relacao');
  const interestSelect = document.querySelector('#contato-interesse');

  intentLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const intentType = link.getAttribute('data-select-intent');
      if (!relationSelect || !interestSelect) return;

      // Apenas auxilia o preenchimento; NUNCA dispara envio automático (Seção 10)
      if (intentType === 'paciente-familiar') {
        relationSelect.value = 'Familiar ou cuidador';
        interestSelect.value = 'Atendimento odontológico';
      } else if (intentType === 'profissional') {
        relationSelect.value = 'Profissional de saúde';
        interestSelect.value = 'Encaminhamento profissional';
      } else if (intentType === 'instituicao') {
        relationSelect.value = 'Instituição ou empresa';
        interestSelect.value = 'Parceria institucional ou empresarial';
      }
    });
  });

  /* ==========================================================================
     4. FORMULÁRIO DE PRIMEIRO CONTATO -> WHATSAPP (Seção 10 e 10A)
     Número atual publicado: https://wa.me/556182559552
     ========================================================================== */
  const WHATSAPP_CLINICO_NUMBER = '556182559552';
  const contactForm = document.querySelector('#form-novo-paciente');
  const formFeedback = document.querySelector('#form-feedback');

  // Mensagens iniciais oficiais por intenção com etiquetas internas (Seções 7.5 e 8.1)
  const INITIAL_MESSAGES = {
    atendimento: '[Site · Paciente/Familiar] Olá! Gostaria de iniciar uma conversa sobre atendimento odontológico pela Vitorino Odontologia.',
    encaminhamento: '[Site · Profissional] Olá! Sou profissional de saúde e gostaria de conversar sobre um encaminhamento para a Vitorino Odontologia.',
    parceria: '[Site · Instituição/Empresa] Olá! Represento uma instituição ou empresa e gostaria de conversar sobre possibilidades de parceria com a Vitorino Odontologia.'
  };

  // Identificação anônima de página atual e página anterior na sessão (Seção 7.8)
  const currentPageSlug = (function () {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    return file.replace(/\.html$/i, '') || 'index';
  })();

  let previousPageSlug = 'direto';
  try {
    const storedPrev = sessionStorage.getItem('vitorino_last_page');
    if (storedPrev && storedPrev !== currentPageSlug) {
      previousPageSlug = storedPrev;
    }
    sessionStorage.setItem('vitorino_last_page', currentPageSlug);
  } catch (e) {
    // Ignorar se sessionStorage não estiver disponível
  }

  // Medição anônima de intenção e páginas de serviço sem dados pessoais ou de saúde (Seção 7.8 + LGPD)
  window.vitorinoAnalytics = {
    events: [],
    trackEvent: function (eventName, params) {
      const payload = Object.assign({ source_page: currentPageSlug }, params || {});
      this.events.push({
        event: eventName,
        params: payload,
        timestamp: new Date().toISOString()
      });
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, payload);
      }
    },
    trackIntentClick: function (intentCategory, ctaLocation) {
      const safeCategory = ['atendimento', 'encaminhamento', 'parceria'].includes(intentCategory)
        ? intentCategory
        : 'atendimento';
      this.trackEvent('whatsapp_intent_click', {
        intent_category: safeCategory,
        previous_page: previousPageSlug,
        cta_location: ctaLocation || 'link'
      });
    },
    trackFormSubmit: function (intentCategory, audienceProfile, contactOrigin) {
      const safeCategory = ['atendimento', 'encaminhamento', 'parceria'].includes(intentCategory)
        ? intentCategory
        : 'atendimento';
      this.trackEvent('form_contact_submit', {
        intent_category: safeCategory,
        audience_profile: audienceProfile || 'nao_informado',
        contact_origin: contactOrigin || 'nao_informado',
        previous_page: previousPageSlug
      });
    }
  };

  // Registrar visualização anônima de páginas de serviço prioritárias (Seção 7.8)
  const serviceSlugs = [
    'vitorino-odontologia',
    'odontologia-domiciliar',
    'odontologia-hospitalar',
    'atendimento-a-beira-leito',
    'odontologia-para-home-care',
    'odontologia-para-ilpis',
    'odontologia-para-pacientes-oncologicos',
    'odontologia-necessidades-especiais',
    'para-profissionais',
    'para-instituicoes',
    'servicos-empresas',
    'educacao-continuada'
  ];
  if (serviceSlugs.includes(currentPageSlug)) {
    window.vitorinoAnalytics.trackEvent('service_page_view', {
      service_slug: currentPageSlug,
      previous_page: previousPageSlug
    });
  }

  // Pré-selecionar intenção via parâmetro ?perfil= na URL (ex.: contato.html?perfil=profissional)
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const perfilParam = urlParams.get('perfil');
    if (perfilParam && relationSelect && interestSelect) {
      if (perfilParam === 'paciente-familiar') {
        relationSelect.value = 'Familiar ou cuidador';
        interestSelect.value = 'Atendimento odontológico';
      } else if (perfilParam === 'profissional') {
        relationSelect.value = 'Profissional de saúde';
        interestSelect.value = 'Encaminhamento profissional';
      } else if (perfilParam === 'instituicao') {
        relationSelect.value = 'Instituição ou empresa';
        interestSelect.value = 'Parceria institucional ou empresarial';
      }
    }
  } catch (e) {
    // Ignorar se URLSearchParams não estiver disponível
  }

  // Rastrear botões diretos de WhatsApp com atributo data-track-intent
  document.querySelectorAll('[data-track-intent]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const category = btn.getAttribute('data-track-intent') || 'atendimento';
      const location = btn.getAttribute('data-track-location') || 'button';
      window.vitorinoAnalytics.trackIntentClick(category, location);
    });
  });

  // Botão de impressão para guia de encaminhamento de 1 página (Seção 8.2)
  document.querySelectorAll('[data-print-guide]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.vitorinoAnalytics.trackEvent('referral_guide_print', {
        source_page: currentPageSlug
      });
      window.print();
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nomeInput = document.querySelector('#contato-nome');
      const telefoneInput = document.querySelector('#contato-telefone');
      const relacaoInput = document.querySelector('#contato-relacao');
      const regiaoInput = document.querySelector('#contato-regiao');
      const interesseInput = document.querySelector('#contato-interesse');
      const origemInput = document.querySelector('#contato-origem');
      const mensagemInput = document.querySelector('#contato-mensagem');

      const nome = nomeInput ? nomeInput.value.trim() : '';
      const telefone = telefoneInput ? telefoneInput.value.trim() : '';
      const relacao = relacaoInput ? relacaoInput.value : '';
      const regiao = regiaoInput ? regiaoInput.value.trim() : '';
      const interesse = interesseInput ? interesseInput.value : '';
      const origem = origemInput ? origemInput.value : '';
      const mensagem = mensagemInput ? mensagemInput.value.trim() : '';

      if (!nome || !telefone) {
        if (!nome && nomeInput) nomeInput.focus();
        else if (!telefone && telefoneInput) telefoneInput.focus();
        return;
      }

      // Define a saudação base conforme a intenção selecionada (Seções 7.5 e 8.1)
      let greeting = INITIAL_MESSAGES.atendimento;
      let analyticsCategory = 'atendimento';
      let demandaTag = 'Atendimento Odontológico';

      if (
        interesse === 'Encaminhamento profissional' ||
        relacao === 'Profissional de saúde'
      ) {
        greeting = INITIAL_MESSAGES.encaminhamento;
        analyticsCategory = 'encaminhamento';
        demandaTag = 'Encaminhamento Profissional';
      } else if (
        interesse === 'Parceria institucional ou empresarial' ||
        interesse === 'Educação ou capacitação' ||
        relacao === 'Instituição ou empresa'
      ) {
        greeting = INITIAL_MESSAGES.parceria;
        analyticsCategory = 'parceria';
        demandaTag = 'Parceria / Capacitação';
      }

      // Registra apenas categorias anônimas (LGPD: nunca enviar nome, telefone ou mensagem livre a analytics)
      window.vitorinoAnalytics.trackIntentClick(analyticsCategory, 'form_submit');
      window.vitorinoAnalytics.trackFormSubmit(analyticsCategory, relacao || 'nao_informado', origem || 'nao_informado');

      // Monta o texto organizado com etiquetas internas para triagem no WhatsApp (Seção 7.5)
      const lines = [greeting, '', '*Triagem inicial (Vitorino Odontologia):*'];
      lines.push('• Etiqueta: ' + demandaTag + ' | Página: ' + currentPageSlug);
      lines.push('• Nome: ' + nome);
      lines.push('• Telefone/WhatsApp: ' + telefone);
      if (relacao) lines.push('• Perfil: ' + relacao);
      if (regiao) lines.push('• Cidade/Região: ' + regiao);
      if (interesse) lines.push('• Interesse: ' + interesse);
      if (origem) lines.push('• Como conheceu: ' + origem);
      if (mensagem) lines.push('• Resumo inicial: ' + mensagem);

      const whatsappUrl =
        'https://wa.me/' +
        WHATSAPP_CLINICO_NUMBER +
        '?text=' +
        encodeURIComponent(lines.join('\n'));

      if (formFeedback) {
        formFeedback.classList.add('is-visible');
      }

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ==========================================================================
     5. BOTÃO FLUTUANTE DE WHATSAPP SEM COBRIR FORMULÁRIO OU RODAPÉ (Seção 4 e 13)
     ========================================================================== */
  const whatsappDock = document.querySelector('.whatsapp-dock');
  const nonOverlapTargets = document.querySelectorAll(
    '#novo-paciente, #form-novo-paciente, .site-footer'
  );

  if (whatsappDock && 'IntersectionObserver' in window && nonOverlapTargets.length > 0) {
    const visibleTargets = new Set();
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target);
          } else {
            visibleTargets.delete(entry.target);
          }
        });
        whatsappDock.classList.toggle('is-hidden-near-target', visibleTargets.size > 0);
      },
      { threshold: 0.1 }
    );

    nonOverlapTargets.forEach(function (target) {
      observer.observe(target);
    });
  }
})();
