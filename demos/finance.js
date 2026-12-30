import {escapeText,metrics,money} from './shared.js';

export const description={
  pt:'Carteira de exemplo no navegador. Registre receitas e despesas para acompanhar o saldo e os gastos por categoria.',
  en:'Sample wallet in the browser. Add income and expenses to see your balance and spending by category.'
};

export function mount(panel,pt){
  const format=money(pt);
  const categories=pt?['Salário','Alimentação','Transporte','Moradia','Lazer','Outros']:
    ['Salary','Food','Transport','Housing','Leisure','Other'];
  const entries=[
    {category:categories[0],cents:320000},
    {category:categories[1],cents:-25000},
    {category:categories[2],cents:-10000}
  ];
  panel.innerHTML=`
    <div class="summary"></div>
    <form>
      <label>${pt?'Tipo':'Type'}<select name="type">
        <option value="-1">${pt?'Despesa':'Expense'}</option>
        <option value="1">${pt?'Receita':'Income'}</option>
      </select></label>
      <label>${pt?'Categoria':'Category'}<select name="category">${categories.map(c=>`<option>${c}</option>`).join('')}</select></label>
      <label>${pt?'Valor':'Amount'} (R$)<input name="amount" type="number" min=".01" max="99999999" step=".01" required></label>
      <button class="primary">${pt?'Adicionar':'Add'}</button>
    </form>
    <div class="spending"></div>
    <h3>${pt?'Lançamentos':'Transactions'}</h3>
    <div class="entries"></div>`;
  const form=panel.querySelector('form');
  const list=panel.querySelector('.entries');
  form.elements.category.selectedIndex=1;

  function render(){
    let income=0;
    let expense=0;
    const totals=new Map();
    for(const {category,cents} of entries){
      if(cents>0) income+=cents;
      else{
        expense-=cents;
        totals.set(category,(totals.get(category)||0)-cents);
      }
    }
    panel.querySelector('.summary').innerHTML=metrics([
      [pt?'Saldo':'Balance',format((income-expense)/100)],
      [pt?'Receitas':'Income',format(income/100)],
      [pt?'Despesas':'Expenses',format(expense/100)]
    ]);
    panel.querySelector('.spending').innerHTML=Array.from(totals,([category,cents])=>
      `<small>${escapeText(category)} · ${format(cents/100)}</small>
       <div class="bar" style="width:${100*cents/expense}%"></div>`).join('');
    list.innerHTML=entries.map(({category,cents},index)=>`
      <div class="row">
        <span>${escapeText(category)}</span><strong>${format(cents/100)}</strong>
        <button data-index="${index}">${pt?'Excluir':'Delete'}</button>
      </div>`).join('');
  }
  form.onsubmit=event=>{
    event.preventDefault();
    const {type,category,amount}=form.elements;
    entries.unshift({category:category.value,cents:Math.round(amount.valueAsNumber*100)*Number(type.value)});
    amount.value='';
    render();
  };
  list.onclick=event=>{
    const button=event.target.closest('button');
    if(!button) return;
    entries.splice(Number(button.dataset.index),1);
    render();
  };
  render();
}
