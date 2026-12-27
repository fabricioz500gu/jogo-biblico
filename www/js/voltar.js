// No Android, o botão voltar sai desta página e retorna ao jogo.
window.Capacitor?.Plugins?.App?.addListener?.('backButton', () => { location.href = 'index.html'; });
