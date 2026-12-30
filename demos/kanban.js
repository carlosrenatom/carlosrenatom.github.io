import {escapeText} from './shared.js';

export const description={
  pt:'Quadro local de exemplo. Crie tarefas, filtre por prioridade e mova os cartões com os botões ou arrastando.',
  en:'Local sample board. Create tasks, filter by priority and move cards using the buttons or drag and drop.'
};

export function mount(panel,pt){
  const columns=pt?['A fazer','Em andamento','Concluído']:['To do','In progress','Done'];
  const priorities=pt?['Baixa','Média','Alta']:['Low','Medium','High'];
  const samples=pt?['Escrever o texto da página inicial','Testar o site no celular','Configurar o domínio']:
    ['Write the homepage copy','Test the mobile site','Set up the domain'];
  const tasks=samples.map((title,status)=>({title,status,priority:2-status}));
  const options=priorities.map((label,i)=>`<option value="${i}">${label}</option>`).join('');
  panel.innerHTML=`
    <form>
      <label>${pt?'Tarefa':'Task'}<input name="title" maxlength="100" required></label>
      <label>${pt?'Prioridade':'Priority'}<select name="priority">${options}</select></label>
      <button class="primary">${pt?'Adicionar':'Add'}</button>
    </form>
    <label>${pt?'Filtrar por prioridade':'Filter by priority'}
      <select class="filter"><option value="">${pt?'Todas':'All'}</option>${options}</select>
    </label>
    <div class="board"></div>`;
  const form=panel.querySelector('form');
  const board=panel.querySelector('.board');
  const filter=panel.querySelector('.filter');
  form.elements.priority.value='1';

  function render(){
    board.innerHTML=columns.map((name,status)=>`
      <div class="column" data-status="${status}">
        <h3>${name}</h3>
        ${tasks.map((task,index)=>{
          if(task.status!==status || (filter.value!=='' && Number(filter.value)!==task.priority)) return '';
          return `<div class="task" data-index="${index}" draggable="true">
            ${escapeText(task.title)}<br><small>${priorities[task.priority]}</small><br>
            ${columns.map((target,i)=>i===status?'':`<button type="button" data-move="${i}" aria-label="${target}">${i<status?'←':'→'} ${target}</button>`).join('')}
          </div>`;
        }).join('')}
      </div>`).join('');
  }

  form.onsubmit=event=>{
    event.preventDefault();
    const title=form.elements.title.value.trim();
    if(!title) return;
    tasks.push({title,status:0,priority:Number(form.elements.priority.value)});
    form.elements.title.value='';
    filter.value='';
    render();
  };
  filter.onchange=render;
  board.onclick=event=>{
    const button=event.target.closest('[data-move]');
    if(!button) return;
    tasks[button.closest('.task').dataset.index].status=Number(button.dataset.move);
    render();
  };
  board.ondragstart=event=>{
    const task=event.target.closest('.task');
    if(task) event.dataTransfer.setData('application/x-task',task.dataset.index);
  };
  board.ondragover=event=>event.preventDefault();
  board.ondrop=event=>{
    event.preventDefault();
    const column=event.target.closest('.column');
    const task=tasks[event.dataTransfer.getData('application/x-task')];
    if(column && task){
      task.status=Number(column.dataset.status);
      render();
    }
  };
  render();
}
