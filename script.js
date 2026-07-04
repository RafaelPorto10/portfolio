(function(){
  "use strict";

  var ADMIN_PASSWORD = "Leafar2707"; // altere aqui para sua própria senha
  var isAdmin = false;

  document.getElementById('year').textContent = new Date().getFullYear();

  /* active nav link on scroll */
  var navLinks = document.querySelectorAll('nav.links a');
  var sections = Array.prototype.slice.call(navLinks).map(function(a){
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if('IntersectionObserver' in window && sections.length){
    var navObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          var id = '#' + entry.target.id;
          navLinks.forEach(function(a){
            a.classList.toggle('active', a.getAttribute('href') === id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function(s){ navObserver.observe(s); });
  }

  /* back to top */
  var toTopBtn = document.getElementById('toTopBtn');
  window.addEventListener('scroll', function(){
    toTopBtn.classList.toggle('show', window.scrollY > 500);
  });
  toTopBtn.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  var navToggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  navToggle.addEventListener('click', function(){ mobileMenu.classList.toggle('open'); });
  mobileMenu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ mobileMenu.classList.remove('open'); });
  });

  /* ---------------- DATA ---------------- */
  // Fonte da verdade: data.json (funciona quando o site está hospedado/aberto via servidor).
  // Se o arquivo não puder ser lido (ex: navegador bloqueando fetch de arquivo local),
  // usamos esta cópia de segurança para o site nunca ficar vazio.
  var FALLBACK_DATA = {
    projects: [
      {
        id: 'casa-falcone',
        title: 'Casa Falcone — Cardápio Digital',
        desc: 'Sistema completo de cardápio digital para restaurante, com painel administrativo próprio para a dona do negócio gerenciar tudo sem depender de ninguém.',
        features: [
          'Painel admin com login seguro (hash de senha)',
          'QR Code gerado automaticamente para as mesas',
          'Marcação de pratos em destaque e indisponíveis'
        ],
        tags: ['Python', 'Flask', 'SQLite', 'HTML/CSS'],
        images: ['assets/falcone-home.jpg', 'assets/falcone-dashboard.jpg', 'assets/falcone-codigo.jpg'],
        demo: '', repo: 'https://github.com/RafaelPorto10/casa-falcone'
      },
      {
        id: 'bi-vendas',
        title: 'BI Vendas — Painel Comercial',
        desc: 'Dashboard de Business Intelligence que transforma uma planilha de vendas em uma API e em gráficos interativos de KPIs comerciais.',
        features: [
          'API própria em Flask servindo os dados em JSON',
          'KPIs: receita total, itens vendidos, ticket médio',
          'Gráficos de receita por produto e por localidade'
        ],
        tags: ['Python', 'Flask', 'Pandas', 'Chart.js'],
        images: ['assets/bi-vendas-home.jpg'],
        demo: '', repo: 'https://github.com/RafaelPorto10/bi-vendas'
      },
      {
        id: 'crehub',
        title: 'CreHub — Diagnóstico Inteligente',
        desc: 'Desafio técnico para vaga de programador: uma aplicação de diagnóstico de marketing com pontuação dinâmica e visual de produto real.',
        features: [
          'Score de oportunidade calculado em tempo real (0–100)',
          'UI dark com design system próprio (Syne + Inter)',
          'Totalmente responsivo e acessível (foco visível, reduced motion)'
        ],
        tags: ['React', 'TypeScript', 'Vite'],
        images: ['assets/crehub-home.jpg'],
        demo: '', repo: 'https://github.com/RafaelPorto10/crehub-challenge'
      },
      {
        id: 'hemovida',
        title: 'HemoVida — Doadores de Sangue',
        desc: 'Sistema web para gerenciar cadastro de doadores de sangue, com login, cadastro completo e consulta filtrada por cidade e tipo sanguíneo.',
        features: [
          'Login de acesso restrito para a equipe',
          'Cadastro com tipo sanguíneo, cidade e última doação',
          'Consulta com filtro por nome, cidade e tipo sanguíneo'
        ],
        tags: ['Python', 'Flask', 'JSON'],
        images: ['assets/hemovida-home.jpg'],
        demo: '', repo: 'https://github.com/RafaelPorto10/hemovida'
      }
    ],
    certs: [
      { id:'c1', title:'Lógica de Programação & Web', subtitle:'HTML, CSS, Python e JavaScript — Curso em vídeo, 2024', image:null },
      { id:'c2', title:'Infraestrutura de Redes', subtitle:'TCP/IP e Troubleshooting de rede — Udemy', image:null },
      { id:'c3', title:'Python', subtitle:'Santander', image:null }
    ]
  };

  var DRAFT_KEY = 'rp_portfolio_draft_v2';
  var projects = [];
  var certs = [];
  var dataReady = false;

  function saveDraft(){
    try{
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ projects: projects, certs: certs, savedAt: Date.now() }));
    }catch(e){ /* localStorage indisponível (ex: navegação privada) — segue sem rascunho local */ }
  }

  function getDraft(){
    try{
      var raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    }catch(e){ return null; }
  }

  function clearDraft(){
    try{ localStorage.removeItem(DRAFT_KEY); }catch(e){}
  }

  function initData(){
    var draft = getDraft();
    return fetch('data.json', { cache: 'no-store' })
      .then(function(res){ if(!res.ok) throw new Error('http '+res.status); return res.json(); })
      .then(function(json){
        // Se existe rascunho local mais novo que ainda não foi exportado, avisa e usa o rascunho.
        if(draft){
          projects = draft.projects || json.projects || [];
          certs = draft.certs || json.certs || [];
          showDraftBanner();
        } else {
          projects = json.projects || [];
          certs = json.certs || [];
        }
      })
      .catch(function(){
        // fetch falhou (comum ao abrir o arquivo direto com duplo-clique, sem servidor)
        if(draft){
          projects = draft.projects || FALLBACK_DATA.projects.slice();
          certs = draft.certs || FALLBACK_DATA.certs.slice();
          showDraftBanner();
        } else {
          projects = FALLBACK_DATA.projects.slice();
          certs = FALLBACK_DATA.certs.slice();
        }
        showLocalFileNotice();
      });
  }

  function showDraftBanner(){
    var b = document.getElementById('draftBanner');
    if(b) b.classList.add('show');
  }
  function showLocalFileNotice(){
    var n = document.getElementById('localFileNotice');
    if(n) n.classList.add('show');
  }

  /* ---------------- RENDER PROJECTS ---------------- */
  var grid = document.getElementById('projectsGrid');

  function githubDownloadUrl(repoUrl){
    if(!repoUrl) return null;
    var clean = repoUrl.trim().replace(/\/+$/,'').replace(/\.git$/,'');
    if(!/^https?:\/\/github\.com\/[^\/]+\/[^\/]+$/.test(clean)) return null;
    return clean + '/archive/refs/heads/main.zip';
  }
  var ICON_GITHUB = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
  var ICON_DOWNLOAD = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 1v9M4.5 7L8 10.5 11.5 7M2 13.5h12"/></svg>';
  var ICON_DEMO = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6.5"/><path d="M6.2 5.3l4 2.7-4 2.7z" fill="currentColor" stroke="none"/></svg>';

  function escapeHtml(s){
    return (s||'').replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function renderProjects(){
    grid.innerHTML = '';
    projects.forEach(function(p, idx){
      var card = document.createElement('div');
      card.className = 'card';

      var media = document.createElement('div');
      media.className = 'card-media';
      if(p.images && p.images.length){
        var img = document.createElement('img');
        img.src = p.images[0];
        img.alt = p.title;
        media.appendChild(img);
        if(p.images.length > 1){
          var dots = document.createElement('div');
          dots.className = 'media-dots';
          p.images.forEach(function(_, i){
            var d = document.createElement('span');
            if(i===0) d.className='active';
            d.addEventListener('click', function(){
              img.src = p.images[i];
              dots.querySelectorAll('span').forEach(function(s,si){ s.className = si===i ? 'active':''; });
            });
            dots.appendChild(d);
          });
          media.appendChild(dots);
        }
      } else {
        var ph = document.createElement('div');
        ph.className = 'ph';
        ph.textContent = (p.title||'?').charAt(0).toUpperCase();
        media.appendChild(ph);
      }
      card.appendChild(media);

      if(isAdmin){
        var admin = document.createElement('div');
        admin.className = 'card-admin';
        admin.innerHTML = '<button class="icon-btn" data-act="edit" title="Editar">✎</button><button class="icon-btn danger" data-act="del" title="Excluir">✕</button>';
        admin.querySelector('[data-act="edit"]').addEventListener('click', function(){ openProjectModal(idx); });
        admin.querySelector('[data-act="del"]').addEventListener('click', function(){
          if(confirm('Excluir o projeto "'+p.title+'"?')){
            projects.splice(idx,1);
            saveDraft();
            renderProjects();
          }
        });
        card.appendChild(admin);
      }

      var body = document.createElement('div');
      body.className = 'card-body';
      var tagsHtml = (p.tags||[]).map(function(t){ return '<span class="tag">'+escapeHtml(t)+'</span>'; }).join('');
      var featHtml = (p.features && p.features.length)
        ? '<ul class="card-features">'+p.features.map(function(f){ return '<li>'+escapeHtml(f)+'</li>'; }).join('')+'</ul>'
        : '';
      var linksHtml = '';
      var dlUrl = githubDownloadUrl(p.repo);
      if(p.repo) linksHtml += '<a href="'+escapeHtml(p.repo)+'" target="_blank" rel="noopener">'+ICON_GITHUB+' Ver no GitHub</a>';
      if(dlUrl) linksHtml += '<a class="primary" href="'+escapeHtml(dlUrl)+'">'+ICON_DOWNLOAD+' Baixar projeto</a>';
      if(p.demo) linksHtml += '<a href="'+escapeHtml(p.demo)+'" target="_blank" rel="noopener">'+ICON_DEMO+' Ver demo</a>';
      body.innerHTML =
        '<h3>'+escapeHtml(p.title)+'</h3>'+
        '<p>'+escapeHtml(p.desc)+'</p>'+
        featHtml+
        '<div class="card-tags">'+tagsHtml+'</div>'+
        (linksHtml ? '<div class="card-links">'+linksHtml+'</div>' : '');
      card.appendChild(body);

      grid.appendChild(card);
    });

    if(isAdmin){
      var addCard = document.createElement('div');
      addCard.className = 'add-card';
      addCard.innerHTML = '<span>+ Adicionar projeto</span>';
      addCard.addEventListener('click', function(){ openProjectModal(null); });
      grid.appendChild(addCard);
    }
  }

  /* ---------------- PROJECT MODAL ---------------- */
  var overlay = document.getElementById('projectModalOverlay');
  var editingIndex = null;
  var pendingImageB64 = null;

  function openProjectModal(idx){
    editingIndex = idx;
    pendingImageB64 = null;
    var p = idx===null ? {title:'',desc:'',tags:[],demo:'',repo:''} : projects[idx];
    document.getElementById('projectModalTitle').textContent = idx===null ? 'Adicionar projeto' : 'Editar projeto';
    document.getElementById('pTitle').value = p.title||'';
    document.getElementById('pDesc').value = p.desc||'';
    document.getElementById('pFeatures').value = (p.features||[]).join('\n');
    document.getElementById('pTags').value = (p.tags||[]).join(', ');
    document.getElementById('pDemo').value = p.demo||'';
    document.getElementById('pRepo').value = p.repo||'';
    document.getElementById('pImage').value = '';
    overlay.classList.add('show');
  }
  function closeProjectModal(){ overlay.classList.remove('show'); }

  document.getElementById('pCancel').addEventListener('click', closeProjectModal);
  document.getElementById('pImage').addEventListener('change', function(e){
    var file = e.target.files[0];
    if(!file) return;
    var reader = new FileReader();
    reader.onload = function(ev){ pendingImageB64 = ev.target.result; };
    reader.readAsDataURL(file);
  });
  document.getElementById('pSave').addEventListener('click', function(){
    var title = document.getElementById('pTitle').value.trim();
    if(!title){ alert('Dê um título ao projeto.'); return; }
    var tags = document.getElementById('pTags').value.split(',').map(function(t){return t.trim();}).filter(Boolean);
    var features = document.getElementById('pFeatures').value.split('\n').map(function(t){return t.trim();}).filter(Boolean);
    var data = {
      id: 'p_'+Date.now(),
      title: title,
      desc: document.getElementById('pDesc').value.trim(),
      tags: tags,
      features: features,
      demo: document.getElementById('pDemo').value.trim(),
      repo: document.getElementById('pRepo').value.trim(),
      images: []
    };
    if(editingIndex!==null){
      data.id = projects[editingIndex].id;
      data.images = projects[editingIndex].images || [];
    }
    if(pendingImageB64){ data.images = [pendingImageB64]; }

    if(editingIndex===null){ projects.push(data); }
    else{ projects[editingIndex] = data; }

    saveDraft();
    renderProjects();
    closeProjectModal();
  });

  /* ---------------- RENDER CERTS ---------------- */
  var certsGrid = document.getElementById('certsGrid');

  function emptyCertSvg(){
    return '<div class="empty"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg><div>Clique para adicionar<br>a foto</div></div>';
  }

  function renderCerts(){
    certsGrid.innerHTML = '';
    certs.forEach(function(c, idx){
      var card = document.createElement('div');
      card.className = 'cert-card' + (c.image ? '' : ' is-empty');

      var shot = document.createElement('div');
      shot.className = 'cert-shot';
      shot.innerHTML = c.image ? '<img src="'+c.image+'" alt="'+escapeHtml(c.title)+'">' : emptyCertSvg();

      var fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.className = 'visually-hidden';
      fileInput.addEventListener('change', function(e){
        var file = e.target.files[0];
        if(!file) return;
        var reader = new FileReader();
        reader.onload = function(ev){
          certs[idx].image = ev.target.result;
          saveDraft();
          renderCerts();
        };
        reader.readAsDataURL(file);
      });
      shot.appendChild(fileInput);
      shot.addEventListener('click', function(){ fileInput.click(); });
      card.appendChild(shot);

      if(isAdmin){
        var admin = document.createElement('div');
        admin.className = 'cert-admin';
        var delBtn = '<button class="icon-btn danger" data-act="del" title="Excluir certificado">✕</button>';
        admin.innerHTML = delBtn;
        admin.querySelector('[data-act="del"]').addEventListener('click', function(ev){
          ev.stopPropagation();
          if(confirm('Excluir este certificado?')){
            certs.splice(idx,1);
            saveDraft();
            renderCerts();
          }
        });
        card.appendChild(admin);
      }

      var info = document.createElement('div');
      info.className = 'cert-info';
      info.innerHTML = '<h3>'+escapeHtml(c.title)+'</h3><p>'+escapeHtml(c.subtitle||'')+'</p>';
      card.appendChild(info);

      certsGrid.appendChild(card);
    });

    if(isAdmin){
      var addCard = document.createElement('div');
      addCard.className = 'add-card';
      addCard.style.minHeight = '180px';
      addCard.innerHTML = '<span>+ Adicionar certificado</span>';
      addCard.addEventListener('click', function(){
        var title = prompt('Nome do curso/certificado:');
        if(!title) return;
        var subtitle = prompt('Instituição / detalhe (opcional):') || '';
        certs.push({ id:'c_'+Date.now(), title:title, subtitle:subtitle, image:null });
        saveDraft();
        renderCerts();
      });
      certsGrid.appendChild(addCard);
    }
  }

  /* ---------------- ADMIN MODE ---------------- */
  var fab = document.getElementById('adminFab');
  var bar = document.getElementById('adminBar');

  function setAdmin(v){
    isAdmin = v;
    fab.classList.toggle('on', v);
    fab.textContent = v ? '🔓' : '🔒';
    bar.classList.toggle('show', v);
    renderProjects();
    renderCerts();
  }

  fab.addEventListener('click', function(){
    if(isAdmin){ setAdmin(false); return; }
    var pass = prompt('Senha para editar o portfólio:');
    if(pass === ADMIN_PASSWORD){ setAdmin(true); }
    else if(pass !== null){ alert('Senha incorreta.'); }
  });
  document.getElementById('exitAdminBtn').addEventListener('click', function(){ setAdmin(false); });

  document.getElementById('exportBtn').addEventListener('click', function(){
    var payload = JSON.stringify({ projects: projects, certs: certs }, null, 2);
    var blob = new Blob([payload], {type:'application/json'});
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'data.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('Baixado! Agora substitua o arquivo "data.json" na pasta do seu site (e no GitHub, se já publicou) para as mudanças aparecerem pra quem visitar.');
  });

  document.getElementById('importBtn').addEventListener('click', function(){
    document.getElementById('importFile').click();
  });
  document.getElementById('importFile').addEventListener('change', function(e){
    var file = e.target.files[0];
    if(!file) return;
    var reader = new FileReader();
    reader.onload = function(ev){
      try{
        var data = JSON.parse(ev.target.result);
        if(data.projects){ projects = data.projects; }
        if(data.certs){ certs = data.certs; }
        saveDraft();
        renderProjects(); renderCerts();
        alert('Dados importados! Continue editando e depois baixe o data.json de novo para publicar.');
      }catch(err){
        alert('Arquivo inválido.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('discardDraftBtn').addEventListener('click', function(){
    if(!confirm('Descartar suas edições não publicadas e voltar para o conteúdo do data.json?')) return;
    clearDraft();
    location.reload();
  });

  initData().then(function(){
    renderProjects();
    renderCerts();
  });
})();
