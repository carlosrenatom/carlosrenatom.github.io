import {load} from './shared.js';

export const description={
  pt:'Escolha uma aula e responda às perguntas. O navegador mostra dicas e acompanha seu progresso nesta sessão.',
  en:'Choose a lesson and answer the questions. The sample lessons are in Portuguese. Progress lasts for this session.'
};

export async function mount(panel,pt,signal){
  const lessons=await load('lessons.json',signal);
  panel.innerHTML=`
    <label>${pt?'Aula':'Lesson'}<select>${lessons.map((lesson,i)=>`<option value="${i}">${lesson.title}</option>`).join('')}</select></label>
    <div class="step"></div>
    <p class="message" role="status"></p>`;
  const select=panel.querySelector('select');
  const step=panel.querySelector('.step');
  const message=panel.querySelector('.message');
  let index=0;
  let attempts=0;
  function render(){
    const {steps}=lessons[select.value];
    if(index===steps.length){
      step.innerHTML=`<h3>${pt?'Aula concluída':'Lesson complete'} · ${attempts} ${pt?'tentativas':'attempts'}</h3>
        <button class="primary">${pt?'Recomeçar':'Restart'}</button>`;
      step.querySelector('button').onclick=restart;
      return;
    }
    const [title,content,question]=steps[index];
    const choices=question.opcoes.map(option=>`<option>${option}</option>`).join('');
    step.innerHTML=`
      <h3>${index+1}/${steps.length} · ${title}</h3>
      <p>${content}</p>
      <form>
        <label>${question.pergunta}
          ${choices?`<select>${choices}</select>`:'<input required>'}
        </label>
        <button class="primary">${pt?'Responder':'Answer'}</button>
      </form>`;
    const form=step.querySelector('form');
    form.onsubmit=event=>{
      event.preventDefault();
      attempts++;
      const answer=form.querySelector('input,select').value.trim().toLowerCase();
      const correct=question.tipo==='numerica'?Number(answer)===Number(question.resposta_certa):
        answer===question.resposta_certa.toLowerCase();
      if(!correct){
        message.textContent=question.feedback_erro+' '+question.dica;
        return;
      }
      message.textContent=question.feedback_acerto;
      index++;
      render();
    };
  }

  function restart(){
    index=0;
    attempts=0;
    message.textContent='';
    render();
  }
  select.onchange=restart;
  render();
}
