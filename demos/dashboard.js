import {load,metrics,money} from './shared.js';

export const description={
  pt:'Explore os dados sintéticos do projeto. Os filtros recalculam os indicadores e o gráfico de receita no navegador.',
  en:'Explore the project’s synthetic data. Filters recalculate the metrics and revenue chart in your browser.'
};

export async function mount(panel,pt,signal){
  const format=money(pt);
  const csv=await load('sales.csv',signal);
  const sales=csv.trim().split(/\r?\n/).slice(1).map(line=>{
    const [date,,category,region,,,,revenue]=line.split(',');
    return {year:date.slice(0,4),category,region,cents:Math.round(Number(revenue)*100)};
  });
  const filters=[
    ['year',pt?'Ano':'Year'],
    ['region',pt?'Região':'Region'],
    ['category',pt?'Categoria':'Category']
  ];
  panel.innerHTML=`
    <form>${filters.map(([key,label])=>{
      const options=[...new Set(sales.map(row=>row[key]))].sort();
      return `<label>${label}<select name="${key}">
        <option value="">${pt?'Todos':'All'}</option>
        ${options.map(value=>`<option>${value}</option>`).join('')}
      </select></label>`;
    }).join('')}</form>
    <div class="summary"></div>
    <h3>${pt?'Receita por categoria':'Revenue by category'}</h3>
    <div class="chart"></div>`;
  const form=panel.querySelector('form');
  function render(){
    const selected=new FormData(form);
    const totals=new Map();
    let revenue=0;
    let orders=0;
    for(const row of sales){
      if(filters.some(([key])=>selected.get(key) && row[key]!==selected.get(key))) continue;
      orders++;
      revenue+=row.cents;
      totals.set(row.category,(totals.get(row.category)||0)+row.cents);
    }
    panel.querySelector('.summary').innerHTML=metrics([
      [pt?'Receita':'Revenue',format(revenue/100)],
      [pt?'Pedidos':'Orders',orders.toLocaleString(pt?'pt-BR':'en-US')],
      [pt?'Ticket médio':'Average order',format(orders?revenue/orders/100:0)]
    ]);
    const ranking=[...totals].sort((a,b)=>b[1]-a[1]);
    panel.querySelector('.chart').innerHTML=ranking.map(([category,cents])=>
      `<small>${category} · ${format(cents/100)}</small>
       <div class="bar" style="width:${100*cents/ranking[0][1]}%"></div>`).join('');
  }
  form.onchange=render;
  render();
}
