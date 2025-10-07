// valores para calculos
const distancia = 120;
const valorPedagio = 20;

// variavel para adicionar os veiculos
var ticketCobrança = "";

// relatorio de informações
let menorVelocidade = Number.MAX_VALUE;
let maiorVelocidade = 0;
let mediaVelocidade = 0;
let totalValores = 0;
let veiculos = 0;

var info = [];

function aoCarregar() {
    let infoSalva = localStorage.getItem("info");
    let turno_finalizado = localStorage.getItem("turnoFinalizado");
    if (infoSalva || turnoFinalizado) {
        info = JSON.parse(infoSalva);
        turnoFinalizado = JSON.parse(turno_finalizado);

        return;
    }

    localStorage.setItem("info", info);
    localStorage.setItem("turnoFinalizado", turnoFinalizado);

}

function gerarTicket(){
    const placa = document.getElementById("placaVeiculo").value;
    const horaEntrada = document.getElementById("horaEntrada").valueAsDate;
    const horaSaida = document.getElementById("horaSaida").valueAsDate;
    const tempo = calcTempo(horaEntrada, horaSaida);
    const velMedia = (distancia/tempo);
    let horaEntradaString = `${horaEntrada.getUTCHours()}:${horaEntrada.getUTCMinutes()}`;
    let horaSaidaString = `${horaSaida.getUTCHours()}:${horaSaida.getUTCMinutes()}`;
    let valorPago = 20.00;
    if (velMedia > 100){
        valorPago = 20.00;
    }else if(velMedia > 60 && velMedia < 100){
        valorPago = (20.00 - (20.00 * 0.1));
    }else if (velMedia < 60){
        valorPago = (20.00 - (20.00 * 0.15))
    }

    calculosRelatorio(velMedia);
    if (info.length() === 0){
        inicioProcesso = `${horaEntrada.getUTCHours()}:${horaEntrada.getUTCMinutes()}`;
    }
    finalProcesso = `${horaSaida.getUTCHours()}:${horaSaida.getUTCMinutes()}`;
    veiculos++;
    totalValores += valorPago;

    let infoFinal = {
        "placa" : placa,
        "horaA" : horaEntradaString,
        "horaB" : horaSaidaString,
        "velocidadeMedia" : velMedia,
        "valorAPagar" : valorPago
    }
    info.push(infoFinal);
    localStorage.setItem("info", JSON.stringify(info));
    window.alert(`-------Ticket-------\nPlaca: ${placa}\nHora de entrada no trecho, parada A: ${horaEntradaString}\nHora de saida do trecho, parada B: ${horaSaidaString}\nTempo gasto no percurso: ${tempo}\nValor a ser cobrado pelo pedágio: R$${valorPago.toFixed(2)}`);
}
function calcTempo(hr1, hr2){
    const tempo = (Math.abs(hr2.getTime() - hr1.getTime())/3600000);
    return tempo;
}
function calculosRelatorio(veloc) {
    if (veloc > maiorVelocidade){
        maiorVelocidade = veloc;
    }
    if (veloc < menorVelocidade){
        menorVelocidade = veloc;
    }
    mediaVelocidade += veloc;
    return;
}
function printRelatorio(){
    let menorVelocidade = 0;
    let maiorVelocidade = 0;
    let totalVelocidade = 0;
    let totalValores = 0;
    let inicioProcesso = "";
    let finalProcesso = "";
    
    if (info.length === 0) {
        window.alert("Nenhum veículo registrado neste turno.");
        return;
    }

    let totalVeiculos = info.length;
    for (let i = 0; i < info.length; i++) {
        const element = info[i];
        const horaA = new Date(element.horaA);
        const horaB = new Date(element.horaB);
        const valor = element.valorAPagar;
        const velocidade = element.velocidadeMedia;
        
        if (i == 0) {
            menorVelocidade = velocidade;
            maiorVelocidade = velocidade;
            inicioProcesso = `${horaA.getTime() / 3600000}`;
        }
        
        if (velocidade > maiorVelocidade) {
            maiorVelocidade = velocidade;
        }
        
        if (velocidade < menorVelocidade) {
            menorVelocidade = velocidade;
        }

        if (i == (info.length - 1)) {
            finalProcesso = `${horaB.getTime() / 3600000}`;
        }
        
        totalVelocidade += velocidade;
        totalValores += valor;
    }
    
    let mediaVelocidade = (totalVelocidade / totalVeiculos).toFixed(2);
    let text = `Menor velocidade registrada: ${menorVelocidade}\nMaior velocidade registrada: ${maiorVelocidade}\nMedia da velocidade registrada: ${mediaVelocidade}\nTotal dos valores cobrados: ${totalValores}\nHora de inicio do processamento: ${inicioProcesso}\nHora do final do processamento: ${finalProcesso}`;
    window.alert(text);
    localStorage.removeItem("info");
    localStorage.removeItem("turnoFinalizado");
    window.location.reload();
}
