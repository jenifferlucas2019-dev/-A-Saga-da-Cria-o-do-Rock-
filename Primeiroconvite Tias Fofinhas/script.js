function iniciar() {
    document.getElementById("jogo").innerHTML = `
        <h2>A Motivação</h2>
        <p>
            Roque teve a ideia de criar um festival de música pela internet,
            chamado Rock in Reels.
        </p>

        <p>
            A Banda Jota Qwert aceitou participar, mas agora ele precisa
            convidar outras bandas.
        </p>

        <button onclick="verdade()">Falar a Verdade</button>
        <button onclick="mentir()">Mentir</button>
    `;
}

function verdade() {
    document.getElementById("jogo").innerHTML = `
        <h2>Tias Fofinhas</h2>

        <p>
            Roque explicou que não tinha camarim nem toalhas de crochê.
            As Tias Fofinhas gostaram da sinceridade.
        </p>

        <p>
            Elas indicaram Yasmina e os Manos para o festival.
        </p>

        <p>
            Yasmina pediu para ser marcada em todas as divulgações.
        </p>

        <button onclick="aceitarYasmina()">Aceitar</button>
        <button onclick="rejeitarYasmina()">Rejeitar</button>
    `;
}

function mentir() {
    document.getElementById("jogo").innerHTML = `
        <h2>Mentira Descoberta</h2>

        <p>
            As Tias Fofinhas descobriram a mentira e desistiram do evento.
            A Banda Jota Qwert também saiu.
        </p>

        <p>
            O pai de Roque ofereceu ajuda financeira para salvar o festival.
        </p>

        <button onclick="assinarContrato()">Sim</button>
        <button onclick="naoAssinar()">Não</button>
    `;
}

function aceitarYasmina() {
    document.getElementById("jogo").innerHTML = `
        <h2>Evento Viral</h2>

        <p>
            Yasmina e os Manos ajudaram a divulgar o festival e tudo viralizou.
        </p>

        <p>
            A banda Horrível Trio pediu para tocar no evento.
        </p>

        <button onclick="aceitarHT()">Sim</button>
        <button onclick="rejeitarHT()">Não</button>
    `;
}

function rejeitarYasmina() {
    document.getElementById("jogo").innerHTML = `
        <h2>Fim</h2>

        <p>
            O festival aconteceu, mas nunca alcançou o sucesso que poderia.
        </p>

        <h3>FIM</h3>

        <button onclick="iniciar()">Jogar Novamente</button>
    `;
}

function assinarContrato() {
    document.getElementById("jogo").innerHTML = `
        <h2>Fim</h2>

        <p>
            Roque assinou o contrato. O festival foi um enorme sucesso
            no submundo da música.
        </p>

        <h3>FIM</h3>

        <button onclick="iniciar()">Jogar Novamente</button>
    `;
}

function naoAssinar() {
    document.getElementById("jogo").innerHTML = `
        <h2>Fim</h2>

        <p>
            Roque recusou a ajuda do pai e fez apenas um pequeno show.
        </p>

        <p>
            Sua música "Perdão" emocionou as Tias Fofinhas, que o perdoaram.
        </p>

        <h3>FIM</h3>

        <button onclick="iniciar()">Jogar Novamente</button>
    `;
}

function aceitarHT() {
    document.getElementById("jogo").innerHTML = `
        <h2>Proposta da Amazonia</h2>

        <p>
            Horrível Trio foi um sucesso. Jeferson Bezerra, CEO da Amazonia,
            ofereceu uma parceria.
        </p>

        <p>
            Porém ele queria retirar as bandas cover do evento.
        </p>

        <button onclick="cortarCovers()">Sim</button>
        <button onclick="manterCovers()">Não</button>
    `;
}

function rejeitarHT() {
    document.getElementById("jogo").innerHTML = `
        <h2>Fim</h2>

        <p>
            O evento teve alguma relevância, mas nunca decolou completamente.
        </p>

        <p>
            A próxima edição será um festival de rap.
        </p>

        <h3>FIM</h3>

        <button onclick="iniciar()">Jogar Novamente</button>
    `;
}

function cortarCovers() {
    document.getElementById("jogo").innerHTML = `
        <h2>Fim</h2>

        <p>
            Os fãs ficaram revoltados com a saída das bandas cover.
        </p>

        <p>
            O festival foi cancelado e nunca mais aconteceu.
        </p>

        <h3>FIM</h3>

        <button onclick="iniciar()">Jogar Novamente</button>
    `;
}

function manterCovers() {
    document.getElementById("jogo").innerHTML = `
        <h2>Fim Feliz</h2>

        <p>
            Roque manteve as bandas cover.
        </p>

        <p>
            A Amazonia conseguiu a liberação das músicas e o festival virou
            um enorme sucesso.
        </p>

        <h3>FIM</h3>

        <button onclick="iniciar()">Jogar Novamente</button>
    `;
}

window.onload = iniciar;