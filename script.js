const content = {
  pt: {
    skip:'Pular para o conteúdo', nav:{about:'Sobre',projects:'Projetos',journey:'Experiência',skills:'Tecnologias',contact:'Contato'},
    hero:{availability:'Disponível para oportunidades',role:'Desenvolvedor web e software',copy:'Desenvolvo interfaces e integrações na Izzyblue Sistemas e crio produtos digitais para clientes como freelancer.',projects:'Ver projetos'},
    about:{p1:'Comecei em suporte técnico, ouvindo usuários e investigando problemas. Hoje, essa experiência me ajuda a entender o que cada pessoa precisa ao usar um sistema.',p2:'Na Izzyblue Sistemas, desenvolvo interfaces web, integro APIs e mantenho sistemas internos. Nos projetos freelance, trabalho da primeira tela à integração com o banco de dados.'},
    projects:{title:'Projetos em destaque',openSourceTitle:'Open source',access:'Visitar projeto',github:'GitHub',site:'Visitar site',close:'Fechar',loading:'Carregando…',error:'Não foi possível carregar a demo. Tente abrir novamente.',test:'Testar demo',code:'Ver código'},
    contact:{title:'Vamos conversar?',copyEmail:'Copiar e-mail',copied:'E-mail copiado.',top:'Voltar ao topo ↑'},
    preview:{overview:'Visão geral',students:'Alunos ativos',workouts:'Treinos concluídos',schedule:'Agenda',training:'Treino A · Inferiores',today:'Hoje',service:'Gesso Acartonado',quote:'Solicitar orçamento'},
    projectsData:{
      closed:[
        {title:'Ativio',description:'Plataforma para personal trainers e alunos, com prescrição e acompanhamento de treinos, avaliações físicas, evolução e agendamento integrado ao Google Agenda.',tech:['Next.js','TypeScript','React Native','Expo','Node.js','Express','PostgreSQL','Prisma'],mark:'ativio',url:'https://ativio.netlify.app/'},
        {title:'Acartoex',description:'Site institucional e plataforma de gestão para uma empresa de drywall e gesso acartonado, com áreas técnica e administrativa.',tech:['React','TypeScript','FastAPI','MySQL'],mark:'acartoex',url:'https://acartoex.com.br/'}
      ],
      openSource:[
        {title:'Lite Launcher',description:'Tela inicial em português para Android TV e TV Box, com navegação pelo controle remoto e favoritos. A demonstração inclui o download do APK.',tech:['Android','Java'],mark:'lite',url:'https://github.com/carlosrenatom/lite-launcher'},
        {title:'API de Biblioteca',description:'API REST para livros, autores, usuários e empréstimos, com autenticação, validação de disponibilidade e multa por atraso.',tech:['FastAPI','Python','JWT'],mark:'library',url:'https://github.com/carlosrenatom/01-fastapi-biblioteca-api'},
        {title:'Gestão de Clínica',description:'Pacientes, médicos, especialidades e agendamentos com validação de conflitos de horário, painel web e API.',tech:['Django','DRF','Bootstrap'],mark:'clinic',url:'https://github.com/carlosrenatom/02-django-clinica-gestao'},
        {title:'Kanban em Equipe',description:'Quadro Kanban com projetos e tarefas, arrastar e soltar, filtros por prioridade e atualizações em tempo real.',tech:['PocketBase','Realtime'],mark:'kanban',url:'https://github.com/carlosrenatom/03-pocketbase-kanban'},
        {title:'Explorações Interativas',description:'Lições ramificadas que respondem ao aluno, com dicas, feedback e progresso.',tech:['FastAPI','JavaScript'],mark:'explorations',url:'https://github.com/carlosrenatom/04-interactive-explorations'},
        {title:'Finanças Pessoais',description:'App com saldo, receitas, despesas, gráfico por categoria e metas de economia.',tech:['Flutter','Dart','SQLite'],mark:'finance',url:'https://github.com/carlosrenatom/05-flutter-financas'},
        {title:'Dashboard de Vendas',description:'KPIs e gráficos de vendas com modelo de ML prevendo a receita dos próximos 14 dias.',tech:['pandas','scikit-learn','Streamlit'],mark:'dashboard',url:'https://github.com/carlosrenatom/06-data-dashboard'},
        {title:'Chatbot de Atendimento',description:'Chatbot que responde a partir de uma base de conhecimento, cita a fonte e admite quando não sabe.',tech:['FastAPI','Hugging Face'],mark:'chatbot',url:'https://github.com/carlosrenatom/07-chatbot'},
        {title:'Aventura 2D',description:'Jogo de plataforma 2D com moedas, inimigos, 3 fases, vidas e recorde salvo.',tech:['Godot','GDScript'],mark:'adventure',url:'https://github.com/carlosrenatom/08-godot-game'},
        {title:'Todo Lens',description:'Extensão que encontra, lista e gerencia comentários TODO, FIXME e NOTE.',tech:['TypeScript','VS Code API'],mark:'todo',url:'https://github.com/carlosrenatom/09-vscode-extension'},
        {title:'Sistema de Gestão do Futebol Infantil',description:'Uma plataforma para apoiar a organização de atletas, treinos, presença, comunicados e relatórios de um programa municipal.',tech:['HTML5','CSS3','JavaScript','Chart.js','localStorage'],mark:'football',url:'https://github.com/carlosrenatom/sistema-gestao-futebol-infantil',siteUrl:'https://treinoinfantil.netlify.app/'},
        {title:'Laboratório de Desenvolvimento',description:'Uma coleção em evolução de interfaces, experimentos e soluções práticas para desenvolvimento web.',tech:['Web'],mark:'lab',url:'https://github.com/carlosrenatom'}
      ]
    },
    timeline:[['2026 — agora','IA aplicada e engenharia de prompts','Criação e refinamento de prompts para pesquisa, estruturação de ideias, documentação e apoio ao desenvolvimento. Uso iterativo de IA generativa com validação humana e foco em resultados úteis.'],['2026 — agora','Desenvolvedor Web freelance','Desenvolvimento de sites e sistemas responsivos com dashboards, autenticação, integração de backend e organização de informações. O Ativio e a Acartoex são projetos em destaque.'],['2025 — agora','Desenvolvedor Web e Software — Izzyblue Sistemas','Desenvolvimento e manutenção de interfaces web, implementação de funcionalidades, correção de bugs, integrações com APIs e banco de dados, e apoio à evolução de sistemas internos.'],['2024 — 2025','Suporte ao cliente — Hello Sistemas','Atendimento técnico, diagnóstico de problemas e acompanhamento de chamados. Essa experiência fortaleceu a escuta de usuários e a tradução de demandas em soluções práticas.'],['2015 — 2022','Técnico em Informática freelance','Suporte a usuários, manutenção de computadores, configuração de sistemas e resolução de problemas técnicos para clientes.']],
    skillsData:[['IA aplicada','Engenharia de prompts, IA generativa, iteração e validação de respostas'],['Frontend','React, Next.js, TypeScript, Vite, Tailwind CSS'],['Backend e dados','Node.js, Express, Python, FastAPI, JWT, PostgreSQL, MySQL, Prisma e APIs REST'],['Mobile','React Native, Expo e TypeScript'],['Interfaces','HTML5, CSS3, JavaScript, responsividade e usabilidade'],['Sistemas','Manutenção, correção de bugs, demandas internas e Delphi'],['Produto e relatórios','Dashboards, formulários, Chart.js e geração de PDFs'],['Fluxo de trabalho','Git, GitHub, VS Code e colaboração com equipes']]
  },
  en: {
    skip:'Skip to content', nav:{about:'About',projects:'Projects',journey:'Experience',skills:'Technologies',contact:'Contact'},
    hero:{availability:'Open to opportunities',role:'Web and software developer',copy:'I build interfaces and API integrations at Izzyblue Sistemas and develop digital products for freelance clients.',projects:'View projects'},
    about:{p1:'I started in technical support, listening to users and investigating issues. That experience helps me understand what people need from the software they use.',p2:'At Izzyblue Sistemas, I build web interfaces, integrate APIs and maintain internal systems. My freelance work spans everything from the first screen to database integration.'},
    projects:{title:'Featured projects',openSourceTitle:'Open source',access:'Visit project',github:'GitHub',site:'Visit site',close:'Close',loading:'Loading…',error:'Could not load the demo. Try opening it again.',test:'Try demo',code:'View code'},
    contact:{title:'Let’s talk',copyEmail:'Copy email',copied:'Email copied.',top:'Back to top ↑'},
    preview:{overview:'Overview',students:'Active students',workouts:'Completed workouts',schedule:'Schedule',training:'Workout A · Lower body',today:'Today',service:'Drywall',quote:'Request a quote'},
    projectsData:{
      closed:[
        {title:'Ativio',description:'A platform for personal trainers and students, with workout programming and tracking, physical assessments, progress monitoring, and scheduling integrated with Google Calendar.',tech:['Next.js','TypeScript','React Native','Expo','Node.js','Express','PostgreSQL','Prisma'],mark:'ativio',url:'https://ativio.netlify.app/'},
        {title:'Acartoex',description:'An institutional website and management platform for a drywall and gypsum board company, with technical and administrative areas.',tech:['React','TypeScript','FastAPI','MySQL'],mark:'acartoex',url:'https://acartoex.com.br/'}
      ],
      openSource:[
        {title:'Lite Launcher',description:'A Portuguese home screen for Android TV and TV boxes, with remote control navigation and favorites. The demo includes an APK download.',tech:['Android','Java'],mark:'lite',url:'https://github.com/carlosrenatom/lite-launcher'},
        {title:'Library API',description:'REST API for books, authors, users, and loans, with authentication, availability validation, and overdue fines.',tech:['FastAPI','Python','JWT'],mark:'library',url:'https://github.com/carlosrenatom/01-fastapi-biblioteca-api'},
        {title:'Clinic Management',description:'Patients, doctors, specialties, and appointments with scheduling conflict validation, a web dashboard, and an API.',tech:['Django','DRF','Bootstrap'],mark:'clinic',url:'https://github.com/carlosrenatom/02-django-clinica-gestao'},
        {title:'Team Kanban',description:'Kanban board with projects and tasks, drag and drop, priority filters, and real-time updates.',tech:['PocketBase','Realtime'],mark:'kanban',url:'https://github.com/carlosrenatom/03-pocketbase-kanban'},
        {title:'Interactive Explorations',description:'Branching lessons that respond to the learner, with hints, feedback, and progress tracking.',tech:['FastAPI','JavaScript'],mark:'explorations',url:'https://github.com/carlosrenatom/04-interactive-explorations'},
        {title:'Personal Finance',description:'App with balances, income, expenses, a spending chart by category, and savings goals.',tech:['Flutter','Dart','SQLite'],mark:'finance',url:'https://github.com/carlosrenatom/05-flutter-financas'},
        {title:'Sales Dashboard',description:'Sales KPIs and charts with an ML model forecasting revenue over the next 14 days.',tech:['pandas','scikit-learn','Streamlit'],mark:'dashboard',url:'https://github.com/carlosrenatom/06-data-dashboard'},
        {title:'Customer Service Chatbot',description:'A chatbot that answers from a knowledge base, cites its sources, and acknowledges when it does not know the answer.',tech:['FastAPI','Hugging Face'],mark:'chatbot',url:'https://github.com/carlosrenatom/07-chatbot'},
        {title:'2D Adventure',description:'A 2D platform game with coins, enemies, 3 levels, lives, and a saved high score.',tech:['Godot','GDScript'],mark:'adventure',url:'https://github.com/carlosrenatom/08-godot-game'},
        {title:'Todo Lens',description:'An extension that finds, lists, and manages TODO, FIXME, and NOTE comments.',tech:['TypeScript','VS Code API'],mark:'todo',url:'https://github.com/carlosrenatom/09-vscode-extension'},
        {title:'Youth Football Management System',description:'A platform that supports the organization of athletes, training sessions, attendance, announcements, and reports for a municipal program.',tech:['HTML5','CSS3','JavaScript','Chart.js','localStorage'],mark:'football',url:'https://github.com/carlosrenatom/sistema-gestao-futebol-infantil',siteUrl:'https://treinoinfantil.netlify.app/'},
        {title:'Development Lab',description:'An evolving collection of interfaces, experiments, and practical web development solutions.',tech:['Web'],mark:'lab',url:'https://github.com/carlosrenatom'}
      ]
    },
    timeline:[['2026 — now','Applied AI and prompt engineering','Creating and refining prompts for research, idea structuring, documentation, and development support. Using generative AI iteratively with human validation and a focus on useful outcomes.'],['2026 — now','Freelance Web Developer','Building responsive websites and systems with dashboards, authentication, backend integrations, and clear information architecture. Ativio and Acartoex are featured projects.'],['2025 — now','Web and Software Developer — Izzyblue Sistemas','Developing and maintaining web interfaces, shipping features, fixing bugs, integrating APIs and databases, and helping internal systems evolve.'],['2024 — 2025','Customer Support Assistant — Hello Sistemas','Provided technical support, investigated issues, and tracked requests. This experience sharpened my ability to listen to users and turn needs into practical solutions.'],['2015 — 2022','Freelance IT Technician','Supported users, maintained computers, configured systems, and solved technical issues directly for clients.']],
    skillsData:[['Applied AI','Prompt engineering, generative AI, iteration, and answer validation'],['Frontend','React, Next.js, TypeScript, Vite, Tailwind CSS'],['Backend and data','Node.js, Express, Python, FastAPI, JWT, PostgreSQL, MySQL, Prisma, and REST APIs'],['Mobile','React Native, Expo, and TypeScript'],['Interfaces','HTML5, CSS3, JavaScript, responsiveness, and usability'],['Systems','Maintenance, bug fixing, internal demands, and Delphi'],['Product and reports','Dashboards, forms, Chart.js, and PDF generation'],['Workflow','Git, GitHub, VS Code, and team collaboration']]
  }
};

const demoDialog = document.getElementById('project-demo');
const demoApp = document.getElementById('demo-app');
const demoNote = demoDialog.querySelector('.demo-note');
const demoClose = demoDialog.querySelector('.demo-close');
let demoSession;

const languageButton = document.querySelector('.language-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
const emailButton = document.querySelector('.email-copy');
const feedback = document.querySelector('.email-feedback');
let language = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt';

function productPreview(mark, labels) {
  if (mark === 'ativio') {
    return `
      <div class="preview ativio" aria-hidden="true">
        <div class="dashboard">
          <div class="dashboard-nav">
            <img src="assets/ativio.svg" alt="" />
            <span>${labels.overview}</span>
            <span>${labels.schedule}</span>
          </div>
          <div class="dashboard-main">
            <strong>${labels.overview}</strong>
            <div class="metrics">
              <div>${labels.students}<b>24</b></div>
              <div>${labels.workouts}<b>42</b></div>
            </div>
            <div class="training">
              <span>MC</span><div>Marina Costa<small>${labels.training}</small></div><small>${labels.today} ✓</small>
            </div>
          </div>
        </div>
      </div>`;
  }
  return `
    <div class="preview acartoex" aria-hidden="true">
      <div class="company">
        <b>Acartoex</b>
        <span>${labels.service}</span>
        <span class="quote">${labels.quote} ↗</span>
      </div>
    </div>`;
}

function renderProjects(data) {
  const {closed, openSource} = data.projectsData;
  const labels = data.projects;
  document.getElementById('project-list').innerHTML = closed.map(project => `
    <article>
      <a class="feature-link" href="${project.url}" aria-label="${labels.access} · ${project.title}" target="_blank" rel="noreferrer">
        ${productPreview(project.mark, data.preview)}
        <h3>${project.title} <span aria-hidden="true">↗</span></h3>
      </a>
      <p>${project.description}</p>
      <small>${project.tech.join(' · ')}</small>
    </article>`).join('');

  document.getElementById('open-source-list').innerHTML = openSource.map(project => {
    const sourceLabel = project.mark === 'lab' ? labels.github : labels.code;
    return `
      <article class="project-row">
        <div class="project-info">
          <svg aria-hidden="true" focusable="false"><use href="assets/project-marks.svg#${project.mark}"></use></svg>
          <div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <small>${project.tech.join(' · ')}</small>
          </div>
        </div>
        <div class="project-links">
          ${project.siteUrl ? `<a href="${project.siteUrl}" target="_blank" rel="noreferrer">${labels.site} <span aria-hidden="true">↗</span></a>` : ''}
          ${project.mark === 'lab' || project.siteUrl ? '' : `<button type="button" data-demo="${project.mark}" aria-haspopup="dialog" aria-label="${labels.test} · ${project.title}">${labels.test} <span aria-hidden="true">↗</span></button>`}
          <a href="${project.url}" target="_blank" rel="noreferrer">${sourceLabel} <span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
  }).join('');
}

async function openDemo(project) {
  const labels = content[language].projects;
  demoSession?.abort();
  demoSession = new AbortController();
  const {signal} = demoSession;
  demoDialog.querySelector('h2').textContent = project.title;
  demoDialog.querySelector('.repo-link').href = project.url;
  demoClose.setAttribute('aria-label', labels.close);
  demoNote.textContent = labels.loading;
  const panel = document.createElement('div');
  demoApp.replaceChildren(panel);
  demoDialog.showModal();
  demoDialog.scrollTop = 0;

  try {
    const {mount, description} = await import(`./demos/${project.mark}.js`);
    if (signal.aborted) return;
    demoNote.textContent = description[language];
    await mount(panel, language === 'pt', signal);
  } catch {
    if (!signal.aborted) {
      panel.replaceChildren();
      demoNote.textContent = labels.error;
    }
  }
}

document.getElementById('open-source-list').addEventListener('click', event => {
  const button = event.target.closest('button[data-demo]');
  if (!button) return;
  const project = content[language].projectsData.openSource.find(item => item.mark === button.dataset.demo);
  if (project) openDemo(project);
});
demoClose.addEventListener('click', () => demoDialog.close());
demoDialog.addEventListener('close', () => {
  if (demoDialog.open) return;
  demoSession.abort();
  demoApp.replaceChildren();
});

function setLanguage(lang) {
  language = lang;
  localStorage.setItem('portfolio-language', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = 'Carlos Renato — ' + content[lang].hero.role;
  const data = content[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = el.dataset.i18n.split('.').reduce((obj, key) => obj[key], data);
  });
  languageButton.querySelectorAll('span').forEach(el => {
    el.classList.toggle('active', el.textContent.toLowerCase() === lang);
  });
  languageButton.setAttribute('aria-label', lang === 'pt' ? 'Mudar idioma para inglês' : 'Change language to Portuguese');
  navigation.setAttribute('aria-label', lang === 'pt' ? 'Navegação principal' : 'Main navigation');
  feedback.textContent = '';
  renderProjects(data);
  document.getElementById('timeline').innerHTML = data.timeline.map(([date, title, description]) => `
    <li><time>${date}</time><div><h3>${title}</h3><p>${description}</p></div></li>`).join('');
  document.getElementById('skill-grid').innerHTML = data.skillsData.map(([title, items]) => `
    <article><h3>${title}</h3><p>${items}</p></article>`).join('');
}

function toggleMenu(open) {
  menuButton.setAttribute('aria-expanded', open);
  navigation.classList.toggle('open', open);
}

menuButton.addEventListener('click', () => {
  const open = !navigation.classList.contains('open');
  toggleMenu(open);
  if (open) navigation.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});
languageButton.addEventListener('click', () => setLanguage(language === 'pt' ? 'en' : 'pt'));
emailButton.addEventListener('click', async () => {
  const email = document.querySelector('.contact-email').href.slice('mailto:'.length);
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = content[language].contact.copied;
  } catch {
    feedback.textContent = email;
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
setLanguage(language);
