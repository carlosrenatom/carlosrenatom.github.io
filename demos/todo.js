import {parseText,sortTodos,filterTodos} from './todo/parser.js';
import {escapeText} from './shared.js';

export const description={
  pt:'O analisador original do Todo Lens roda aqui. Edite o texto ou cole um trecho de código para localizar comentários.',
  en:'The original Todo Lens parser runs here. Edit the text or paste some code to find comments.'
};

export function mount(panel,pt){
  panel.innerHTML=`
    <label>${pt?'Código de exemplo':'Sample code'}
      <textarea rows="5" spellcheck="false" maxlength="100000">// TODO: ${pt?'Adicionar testes':'Add tests'}
// FIXME: ${pt?'Corrigir o cálculo!':'Fix calculation!'}
const total = 42;
// NOTE: ${pt?'Valor de exemplo':'Sample value'}
// TODO [x] ${pt?'Concluído':'Done'}</textarea>
    </label>
    <div class="row">
      <label>${pt?'Filtrar':'Filter'}
        <select><option value="">${pt?'Todos':'All'}</option><option>TODO</option><option>FIXME</option><option>NOTE</option></select>
      </label>
      <strong role="status"></strong>
    </div>
    <div class="results"></div>`;
  const input=panel.querySelector('textarea');
  const filter=panel.querySelector('select');
  const levels=pt?{high:'Alta',medium:'Média',low:'Baixa'}:{high:'High',medium:'Medium',low:'Low'};
  function render(){
    const parsed=parseText(input.value,'example.js');
    const results=sortTodos(filterTodos(parsed,{keyword:filter.value}));
    panel.querySelector('strong').textContent=results.length+' '+(pt?'resultados':'matches');
    panel.querySelector('.results').innerHTML=results.map(item=>`
      <div class="row">
        <span><b>${item.keyword}</b> · ${escapeText(item.text)}<br>
          <small>${pt?'Linha':'Line'} ${item.line} · ${levels[item.priority]}</small>
        </span>
      </div>`).join('');
  }
  input.oninput=filter.onchange=render;
  render();
}
