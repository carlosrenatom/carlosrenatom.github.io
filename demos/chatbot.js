import {load} from './shared.js';

export const description={
  pt:'Busca local por palavras na base da Loja Exemplo. Pergunte sobre entrega, trocas ou pagamentos e confira a fonte.',
  en:'Local keyword search in the sample store’s Portuguese knowledge base. Try one of the suggested questions.'
};

const ignored=new Set('a o as os um uma de do da dos das em no na nos nas por para com sem e ou que se como qual quais onde quando meu minha meus minhas seu sua voce eu eh sao ser tem tenho posso quero gostaria voces isso'.split(' '));

function words(text){
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
    .split(/[^a-z0-9]+/).filter(word=>word.length>1 && !ignored.has(word));
}

function search(entries,question){
  const query=new Set(words(question));
  const ranked=entries.map(item=>{
    const title=words(item.question);
    const body=words(item.answer);
    let score=0;
    for(const word of query){
      if(title.includes(word)) score+=3;
      else if(body.includes(word)) score++;
    }
    return {item,score};
  });
  ranked.sort((a,b)=>b.score-a.score);
  return ranked[0].score?ranked[0].item:null;
}

export async function mount(panel,pt,signal){
  const {entries}=await load('knowledge_base.json',signal);
  panel.innerHTML=`
    <form>
      <label>${pt?'Sua pergunta':'Your question'}<input maxlength="300" required></label>
      <button class="primary">${pt?'Enviar':'Send'}</button>
    </form>
    <div class="suggestions row"></div>
    <div role="status"><p class="answer"></p><small></small></div>`;
  const form=panel.querySelector('form');
  const input=form.querySelector('input');
  const suggestions=panel.querySelector('.suggestions');
  for(const id of ['entrega-prazo','troca-prazo','pagamento-pix']){
    const button=document.createElement('button');
    button.textContent=entries.find(item=>item.id===id).question;
    button.onclick=()=>{
      input.value=button.textContent;
      form.requestSubmit();
    };
    suggestions.append(button);
  }

  form.onsubmit=event=>{
    event.preventDefault();
    const greeting=/^(oi|ol[aá]|bom dia|boa tarde|boa noite|hello|hey)[!?.]*$/i.test(input.value.trim());
    if(greeting){
      panel.querySelector('.answer').textContent=pt?
        'Olá! Posso ajudar com pedidos, entrega, troca, pagamento, garantia ou conta.':
        'Hello! I can help with orders, delivery, returns, payments, warranties or accounts.';
      panel.querySelector('small').textContent='';
      return;
    }
    const result=search(entries,input.value);
    panel.querySelector('.answer').textContent=result?.answer ??
      (pt?'Não encontrei essa informação na base de conhecimento.':'I could not find that in the knowledge base.');
    panel.querySelector('small').textContent=result?result.source:'';
  };
}
