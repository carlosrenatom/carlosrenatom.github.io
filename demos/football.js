export const description = {
  pt: 'Escolha uma turma e marque a presença dos atletas no treino. A chamada usa dados de exemplo e dura até fechar a janela.',
  en: 'Choose a group and mark attendance for the training session. Sample data lasts until you close this window.'
};

export function mount(panel, pt) {
  const groups = {
    A: ['João Silva', 'Luana Pereira', 'Gabriel Santos'],
    B: ['Pedro Costa', 'Ana Souza', 'Rafael Oliveira']
  };
  const attendance = {A: new Set(groups.A), B: new Set(groups.B)};
  panel.innerHTML = `
    <label>${pt ? 'Turma' : 'Group'}
      <select><option>A</option><option>B</option></select>
    </label>
    <div class="players"></div>
    <p class="message" role="status"></p>`;

  const select = panel.querySelector('select');
  const players = panel.querySelector('.players');
  const summary = panel.querySelector('.message');

  function updateSummary() {
    const total = groups[select.value].length;
    const present = attendance[select.value].size;
    const percentage = Math.round(present / total * 100);
    summary.textContent = `${pt ? 'Presença' : 'Attendance'} · ${present}/${total} (${percentage}%)`;
  }

  function renderGroup() {
    const group = select.value;
    players.innerHTML = groups[group].map(name => `
      <label class="attendance">
        <input type="checkbox" value="${name}" ${attendance[group].has(name) ? 'checked' : ''}>
        ${name}
      </label>`).join('');
    updateSummary();
  }

  players.onchange = ({target}) => {
    const present = attendance[select.value];
    if (target.checked) present.add(target.value);
    else present.delete(target.value);
    updateSummary();
  };
  select.onchange = renderGroup;
  renderGroup();
}
