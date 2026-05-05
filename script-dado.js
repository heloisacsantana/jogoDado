const facesDado = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const cores = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];
let contagemJogadas = 0;

function jogarDado() {
    const areaDado = document.getElementById('areaDado');
    const historico = document.getElementById('historico');

    areaDado.classList.add('animar-dado');

    setTimeout(() => {
        areaDado.classList.remove('animar-dado');

        const indiceSorteado = Math.floor(Math.random() * 6);
        const numeroReal = indiceSorteado + 1;

        areaDado.innerText = facesDado[indiceSorteado];

        const corSorteada = cores[Math.floor(Math.random() * cores.length)];
        areaDado.style.color = corSorteada;

        contagemJogadas++;
        const itemHistorico = document.createElement('li');
        itemHistorico.innerHTML = `<strong>Jogada ${contagemJogadas}:</strong> Tirou o número ${numeroReal} <span style="color:${corSorteada}">${facesDado[indiceSorteado]}</span>`;
        
        historico.prepend(itemHistorico);
    }, 500);
}