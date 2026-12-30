export const description = {
  pt: 'Teste a navegação pelo controle remoto e os favoritos do Android TV.',
  en: 'Try remote control navigation and favorites on Android TV.'
};

export function mount(panel, pt) {
  const frame = document.createElement('iframe');
  frame.title = 'Lite Launcher';
  frame.src = 'https://carlosrenatom.github.io/lite-launcher/' + (pt ? '' : '?en');
  panel.append(frame);
}
