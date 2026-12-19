// Alternar abas dos modelos de servidor
function mudarTab(modeloId, botaoClicado) {
    document.querySelectorAll('.model-display').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(modeloId).classList.add('active');
    botaoClicado.classList.add('active');
}

// Copiar link do Discord com feedback visual
function copiarConvite() {
    const link = "https://discord.gg/cA3fg63cNP";
    
    navigator.clipboard.writeText(link).then(() => {
        const btn = document.getElementById('btn-copy');
        const textoOriginal = btn.innerText;
        
        btn.innerText = "✅ Convite Copiado!";
        btn.style.borderColor = "#4ade80";
        btn.style.color = "#4ade80";
        
        setTimeout(() => {
            btn.innerText = textoOriginal;
            btn.style.borderColor = "";
            btn.style.color = "";
        }, 2500);
    });
}

// Animação dos contadores ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
    const contadores = document.querySelectorAll('.stat-number');
    
    contadores.forEach(contador => {
        const alvo = Number(contador.getAttribute('data-target'));
        const prefixo = contador.getAttribute('data-prefix') || '';
        const sufixo = contador.getAttribute('data-suffix') || '';
        
        if (alvo === 0) {
            contador.innerText = `${prefixo}0${sufixo}`;
            return;
        }

        let atual = 0;
        const duracao = 1500; // 1.5 segundos
        const incremento = Math.ceil(alvo / (duracao / 20));

        const timer = setInterval(() => {
            atual += incremento;
            if (atual >= alvo) {
                contador.innerText = `${prefixo}${alvo}${sufixo}`;
                clearInterval(timer);
            } else {
                contador.innerText = `${prefixo}${atual}${sufixo}`;
            }
        }, 20);
    });
});