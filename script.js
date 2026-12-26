const content = {
  pt: {
    skip:'Pular para o conteúdo', nav:{about:'Sobre',projects:'Projetos',journey:'Jornada',skills:'Skills',contact:'Contato'},
    hero:{availability:'Disponível para oportunidades',eyebrow:'01 — PORTFÓLIO / 2026',title:'Construindo experiências digitais <em>claras</em> e funcionais.',copy:'Sou Carlos Renato, desenvolvedor web e software. Transformo ideias e necessidades reais em interfaces e sistemas que fazem sentido para as pessoas.',projects:'Explorar projetos',email:'Vamos conversar',scroll:'Role para descobrir'},
    about:{eyebrow:'SOBRE MIM',title:'Código com intenção.<br /><em>Aprendizado</em> em movimento.',caption:'Meu espaço de criação — onde ideias viram interfaces.',p1:'Sou desenvolvedor web e software, com experiência em interfaces, integrações com APIs e evolução de sistemas. Atualmente atuo na Izzyblue Sistemas e também desenvolvo projetos freelance.',p2:'Trago uma base que passa por suporte técnico, contato direto com usuários e desenvolvimento de produtos como o Ativio, uma plataforma para personal trainers, e a Acartoex. Gosto de transformar necessidades reais em soluções simples, responsivas e bem organizadas.',link:'Conheça minha jornada'},
    projects:{eyebrow:'03 — PROJETOS SELECIONADOS',title:'Projetos',openSourceTitle:'Projetos Open Source',intro:'Projetos que transformam requisitos em experiências úteis, acessíveis e bem organizadas.',previous:'Anterior',next:'Próximo',show:'Mostrar projeto',access:'Acessar projeto',github:'Abrir no GitHub',site:'Visitar site'},
    journey:{eyebrow:'JORNADA',title:'Em constante<br /><em>construção.</em>',linkedin:'Veja minha trajetória no LinkedIn'},skills:{eyebrow:'05 — FERRAMENTAS',title:'Tecnologia a serviço<br />da <em>experiência.</em>'},
    contact:{eyebrow:'06 — CONTATO',title:'Vamos criar algo<br /><em>relevante?</em>',copy:'Aberto a oportunidades, colaborações e boas conversas.',copyEmail:'Copiar e-mail',copied:'E-mail copiado.'},footer:'Feito com intenção.',
    projectsData:{
      closed:[
        {title:'Ativio',description:'Plataforma para personal trainers e alunos, com prescrição e acompanhamento de treinos, avaliações físicas, evolução e agendamento integrado ao Google Agenda.',tech:['Next.js','TypeScript','React Native','Expo','Node.js','Express','PostgreSQL','Prisma'],mark:'ativio',url:'https://ativio.netlify.app/'},
        {title:'Acartoex',description:'Site institucional e plataforma de gestão para uma empresa de drywall e gesso acartonado, com áreas técnica e administrativa.',tech:['React','TypeScript','FastAPI','MySQL'],mark:'acartoex',url:'https://acartoex.com.br/'}
      ],
      openSource:[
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
    skip:'Skip to content', nav:{about:'About',projects:'Projects',journey:'Journey',skills:'Skills',contact:'Contact'},
    hero:{availability:'Open to opportunities',eyebrow:'01 — PORTFOLIO / 2026',title:'Building <em>clear</em> and functional digital experiences.',copy:'I am Carlos Renato, a web and software developer. I turn ideas and real needs into interfaces and systems that make sense to people.',projects:'Explore projects',email:'Let’s talk',scroll:'Scroll to discover'},
    about:{eyebrow:'ABOUT ME',title:'Code with intention.<br /><em>Learning</em> in motion.',caption:'My creative space — where ideas become interfaces.',p1:'I am a web and software developer with experience in interfaces, API integrations, and system evolution. I currently work at Izzyblue Sistemas while also building freelance projects.',p2:'My background combines technical support, direct contact with users, and products such as Ativio, a platform for personal trainers, and Acartoex. I enjoy turning real needs into simple, responsive, and well-organized solutions.',link:'Discover my journey'},
    projects:{eyebrow:'03 — SELECTED PROJECTS',title:'Projects',openSourceTitle:'Open Source Projects',intro:'Projects that turn requirements into useful, accessible, and well-organized experiences.',previous:'Previous',next:'Next',show:'Show project',access:'Open project',github:'Open on GitHub',site:'Visit site'},
    journey:{eyebrow:'JOURNEY',title:'Always under<br /><em>construction.</em>',linkedin:'See my career on LinkedIn'},skills:{eyebrow:'05 — TOOLS',title:'Technology serving<br />the <em>experience.</em>'},
    contact:{eyebrow:'06 — CONTACT',title:'Shall we create<br />something <em>meaningful?</em>',copy:'Open to opportunities, collaborations, and good conversations.',copyEmail:'Copy email',copied:'Email copied.'},footer:'Made with intention.',
    projectsData:{
      closed:[
        {title:'Ativio',description:'A platform for personal trainers and students, with workout programming and tracking, physical assessments, progress monitoring, and scheduling integrated with Google Calendar.',tech:['Next.js','TypeScript','React Native','Expo','Node.js','Express','PostgreSQL','Prisma'],mark:'ativio',url:'https://ativio.netlify.app/'},
        {title:'Acartoex',description:'An institutional website and management platform for a drywall and gypsum board company, with technical and administrative areas.',tech:['React','TypeScript','FastAPI','MySQL'],mark:'acartoex',url:'https://acartoex.com.br/'}
      ],
      openSource:[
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

const languageButton=document.querySelector('.language-toggle');
let language=localStorage.getItem('portfolio-language')||'pt';
const projectGroups=document.querySelectorAll('[data-project-group]');
const projectSelections={closed:0,openSource:0};
const demoUrls={
  library:'https://cr-biblioteca-api.netlify.app/',
  clinic:'https://cr-gestao-clinica.netlify.app/',
  kanban:'https://cr-kanban-equipe.netlify.app/',
  explorations:'https://cr-exploracoes-interativas.netlify.app/',
  finance:'https://cr-financas-pessoais.netlify.app/',
  dashboard:'https://cr-dashboard-vendas.netlify.app/',
  chatbot:'https://cr-chatbot-atendimento.netlify.app/',
  adventure:'https://cr-aventura-2d.netlify.app/',
  todo:'https://cr-todo-lens.netlify.app/',
};
const formatProjectNumber=(number)=>String(number).padStart(2,'0');
const wrapProjectIndex=(index,total)=>(index+total)%total;

function renderProjectMark(project){
  return `<svg class="project-mark" aria-hidden="true" focusable="false"><use href="assets/project-marks.svg#${project.mark}"></use></svg>`;
}

function renderProjectGroup(group,data,direction=0){
  const key=group.dataset.projectGroup;
  const projects=data.projectsData[key];
  const labels=data.projects;
  const index=projectSelections[key];
  const project=projects[index];
  const feature=group.querySelector('.project-feature');
  const demo=demoUrls[project.mark];
  const site=demo?(language==='en'?demo+'?en':demo):project.siteUrl;
  const linkLabel=key==='closed'?labels.access:project.mark==='lab'?labels.github:language==='pt'?'Ver código':'View code';
  const testLabel=language==='pt'?'Testar demo':'Try demo';

  feature.innerHTML=`
    <div class="project-feature-content">
      <span class="project-index">${formatProjectNumber(index+1)} / ${formatProjectNumber(projects.length)}</span>
      <div class="project-mark-stage" aria-hidden="true">${renderProjectMark(project)}</div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-links">
      ${site?`<a class="button button-primary" href="${site}" target="_blank" rel="noreferrer">${demo?testLabel:labels.site} <span aria-hidden="true">↗</span></a>`:''}
      <a class="button ${site?'':'button-primary'}" href="${project.url}" target="_blank" rel="noreferrer">${linkLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </div>`;

  if(direction && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    feature.querySelector('.project-feature-content').animate(
      [{opacity:0,transform:`translateX(${direction*18}px)`},{opacity:1,transform:'translateX(0)'}],
      {duration:320,easing:'cubic-bezier(.22,.61,.36,1)'}
    );
  }

  group.querySelectorAll('[data-project-step]').forEach((button)=>{
    const step=Number(button.dataset.projectStep);
    const neighbor=projects[wrapProjectIndex(index+step,projects.length)];
    button.querySelector('.project-neighbor-title').textContent=neighbor.title;
    button.setAttribute('aria-label',`${step<0?labels.previous:labels.next} — ${neighbor.title}`);
  });

  const thumbnails=group.querySelector('.project-thumbnails');
  if(!thumbnails.children.length){
    thumbnails.innerHTML=projects.map((item,position)=>`
      <button class="project-thumbnail" type="button" data-project-index="${position}" aria-controls="${feature.id}">
        <span class="project-thumbnail-mark" aria-hidden="true">${renderProjectMark(item)}</span>
        <span class="project-index">${formatProjectNumber(position+1)}</span>
      </button>`).join('');
  }
  Array.from(thumbnails.children).forEach((button,position)=>{
    const title=projects[position].title;
    button.setAttribute('aria-label',`${labels.show} ${formatProjectNumber(position+1)} — ${title}`);
    button.title=title;
    if(position===index) button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  });
}

projectGroups.forEach((group)=>{
  group.addEventListener('click',(event)=>{
    const button=event.target.closest('button[data-project-step],button[data-project-index]');
    if(!button) return;
    const key=group.dataset.projectGroup;
    const data=content[language];
    const index=projectSelections[key];
    const nextIndex=button.hasAttribute('data-project-index')
      ?Number(button.dataset.projectIndex)
      :wrapProjectIndex(index+Number(button.dataset.projectStep),data.projectsData[key].length);
    if(nextIndex===index) return;
    projectSelections[key]=nextIndex;
    const direction=Number(button.dataset.projectStep)||Math.sign(nextIndex-index);
    renderProjectGroup(group,data,direction);
  });
});

const setLanguage=(lang)=>{language=lang;localStorage.setItem('portfolio-language',lang);document.documentElement.lang=lang==='pt'?'pt-BR':'en';const data=content[lang];document.querySelectorAll('[data-i18n]').forEach((el)=>{const value=el.dataset.i18n.split('.').reduce((obj,key)=>obj[key],data);el.textContent=value});document.querySelectorAll('[data-i18n-html]').forEach((el)=>{const value=el.dataset.i18nHtml.split('.').reduce((obj,key)=>obj[key],data);el.innerHTML=value});languageButton.querySelectorAll('span').forEach((el)=>el.classList.toggle('active',el.textContent.toLowerCase()===lang));languageButton.setAttribute('aria-label',lang==='pt'?'Mudar idioma para inglês':'Change language to Portuguese');renderCollections(data)};
function renderCollections(data){projectGroups.forEach((group)=>renderProjectGroup(group,data));document.getElementById('timeline').innerHTML=data.timeline.map(([date,title,description])=>`<li class="reveal"><time>${date}</time><h3>${title}</h3><p>${description}</p></li>`).join('');document.getElementById('skill-grid').innerHTML=data.skillsData.map(([title,items])=>`<article class="skill-group reveal"><h3>${title}</h3><p>${items}</p></article>`).join('');observeReveals()}
function observeReveals(){const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal:not(.is-visible)').forEach((el)=>observer.observe(el))}
languageButton.addEventListener('click',()=>setLanguage(language==='pt'?'en':'pt'));document.getElementById('year').textContent=new Date().getFullYear();setLanguage(language);observeReveals();const emailCopyButton=document.querySelector('.email-copy');const emailFeedback=document.querySelector('.email-feedback');emailCopyButton.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(emailCopyButton.dataset.email);emailFeedback.textContent=content[language].contact.copied}catch{emailFeedback.textContent=emailCopyButton.dataset.email}});
