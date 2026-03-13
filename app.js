document.addEventListener("DOMContentLoaded", function () {

initMapa();
initGrafico();
initQuiz();

});


// =======================
// MAPA
// =======================

function initMapa(){

const mapContainer = document.getElementById("map");

if(!mapContainer) return;

const map = L.map('map').setView([-22.9068,-43.1729],12);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap'
}
).addTo(map);

L.marker([-22.9068,-43.1729])
.addTo(map)
.bindPopup("Delegacia da Mulher - Rio de Janeiro");

}


// =======================
// GRÁFICO
// =======================

function initGrafico(){

const graficoCanvas = document.getElementById("grafico");

if(!graficoCanvas) return;

const ctx = graficoCanvas.getContext("2d");

new Chart(ctx,{
type:"bar",

data:{
labels:[
"Links fraudulentos",
"Mensagens falsas",
"Perfis falsos",
"Outros golpes"
],

datasets:[{
label:"Principais golpes digitais no Brasil (%)",
data:[45,30,15,10],

backgroundColor:[
"#7b1fa2",
"#9c27b0",
"#ba68c8",
"#ce93d8"
]

}]
},

options:{

responsive:true,

plugins:{
title:{
display:true,
text:"Distribuição percentual dos principais golpes digitais"
}
},

scales:{
y:{
beginAtZero:true,
ticks:{
callback:function(value){
return value+"%"
}
}
}
}

}

});

}


// =======================
// QUIZ
// =======================

let perguntas=[

["Usar a mesma senha em vários sites é seguro?",false],
["A autenticação em dois fatores aumenta a segurança?",true],
["Clicar em links recebidos de desconhecidos pode ser perigoso?",true],
["Perfis falsos são usados em golpes digitais?",true],
["Compartilhar código de verificação por mensagem é seguro?",false],
["Senhas devem conter letras, números e símbolos?",true]

];

let atual = 0;
let pontos = 0;

function initQuiz(){

if(!document.getElementById("pergunta")) return;

mostrarPergunta();

}

function mostrarPergunta(){

document.getElementById("pergunta").innerText =
perguntas[atual][0];

}

function responder(resp){

if(resp === perguntas[atual][1]){
pontos++;
}

atual++;

if(atual >= perguntas.length){

document.getElementById("resultado").innerHTML =
"Pontuação: "+pontos+" de "+perguntas.length+
"<br><br>Você concluiu o quiz.";

}else{

mostrarPergunta();

}

}


// =======================
// CERTIFICADO
// =======================

function gerarCertificado(){

let nome=document.getElementById("nomeCertificado").value.trim()

if(nome===""){
alert("Digite seu nome")
return
}

let canvas=document.createElement("canvas")
canvas.width=1600
canvas.height=1000

let ctx=canvas.getContext("2d")

// FUNDO
ctx.fillStyle="#ffffff"
ctx.fillRect(0,0,1600,1000)


// BORDA EXTERNA
ctx.strokeStyle="#6a1b9a"
ctx.lineWidth=14
ctx.strokeRect(20,20,1560,960)


// BORDA INTERNA
ctx.strokeStyle="#d4af37"
ctx.lineWidth=6
ctx.strokeRect(80,80,1440,840)


// TÍTULO
ctx.fillStyle="#6a1b9a"
ctx.font="bold 70px serif"
ctx.textAlign="center"
ctx.fillText("CERTIFICADO DE CONCLUSÃO",800,220)


// TEXTO
ctx.fillStyle="#333"
ctx.font="32px Arial"
ctx.fillText("Certificamos que",800,350)


// NOME
ctx.font="bold 56px Arial"
ctx.fillText(nome,800,430)


// DESCRIÇÃO
ctx.font="30px Arial"
ctx.fillText("Concluiu o treinamento de",800,520)
ctx.fillText("Segurança Digital e Igualdade de Gênero",800,570)
ctx.fillText("Projeto Educacional de Conscientização Digital",800,640)


// ANO
let ano=new Date().getFullYear()
ctx.font="26px Arial"
ctx.fillText("Ano: "+ano,800,700)


// ASSINATURA
ctx.beginPath()
ctx.moveTo(520,780)
ctx.lineTo(1080,780)
ctx.strokeStyle="#000"
ctx.lineWidth=2
ctx.stroke()

ctx.font="italic 40px cursive"
ctx.fillText("Isabele Bivar",800,760)

ctx.font="22px Arial"
ctx.fillText("Coordenação do Projeto",800,820)


// SELO DOURADO
ctx.beginPath()
ctx.arc(1320,650,90,0,Math.PI*2)
ctx.fillStyle="#d4af37"
ctx.fill()

ctx.strokeStyle="#a88c2c"
ctx.lineWidth=6
ctx.stroke()

ctx.fillStyle="#fff"
ctx.font="bold 24px Arial"
ctx.fillText("OFICIAL",1320,655)


// NÚMERO DO CERTIFICADO (agora mais acima)
let numero=Math.floor(Math.random()*900000)+100000

ctx.fillStyle="#333"
ctx.font="22px Arial"
ctx.textAlign="left"
ctx.fillText("Certificado Nº "+numero,120,900)


// QR CODE VISUAL (reposicionado)
ctx.fillStyle="#000"

let startX=1380
let startY=860

for(let i=0;i<12;i++){
for(let j=0;j<12;j++){

if(Math.random()>0.5){
ctx.fillRect(startX+i*6,startY+j*6,5,5)
}

}
}


// DOWNLOAD
let link=document.createElement("a")
link.download="certificado-seguranca-digital.png"
link.href=canvas.toDataURL()
link.click()


// LIMPAR CAMPO
document.getElementById("nomeCertificado").value=""

}
// =======================
// CHATBOT
// =======================

// CHATBOT INTELIGENTE

function toggleChat(){

let chat=document.getElementById("chatbot")

if(chat.style.display==="flex"){
chat.style.display="none"
}else{
chat.style.display="flex"
}

}

function enviar(){

let texto=document.getElementById("msg").value.toLowerCase()

let resposta=""

let bancoRespostas=[

{
palavras:["senha","password"],
resposta:"Use senhas fortes com letras maiúsculas, minúsculas, números e símbolos. Nunca reutilize a mesma senha em vários sites."
},

{
palavras:["golpe","fraude","crime"],
resposta:"Golpes digitais geralmente usam mensagens falsas ou links fraudulentos. Nunca forneça dados pessoais ou bancários sem verificar a origem."
},

{
palavras:["phishing","email falso","link falso"],
resposta:"Phishing é quando criminosos criam páginas falsas para roubar dados. Sempre verifique a URL do site antes de inserir informações."
},

{
palavras:["whatsapp","clonar","clonagem"],
resposta:"Golpistas podem clonar contas pedindo códigos de verificação. Nunca compartilhe códigos recebidos por SMS ou WhatsApp."
},

{
palavras:["wifi","wi-fi","rede pública"],
resposta:"Evite acessar bancos ou inserir senhas em redes Wi-Fi públicas. Essas redes podem ser usadas para interceptar dados."
},

{
palavras:["site falso","url","site seguro"],
resposta:"Verifique se o site possui https:// e se o endereço está correto. Pequenas alterações no domínio podem indicar fraude."
},

{
palavras:["denunciar","delegacia","policia"],
resposta:"Você pode denunciar crimes digitais em delegacias especializadas ou na Delegacia da Mulher."
},

{
palavras:["ajuda","socorro"],
resposta:"Se você sofreu um golpe digital: mude suas senhas, avise seu banco e registre ocorrência."
},

{
palavras:["segurança","proteger"],
resposta:"Ative autenticação em dois fatores, utilize senhas fortes e evite clicar em links desconhecidos."
}

]

for(let i=0;i<bancoRespostas.length;i++){

for(let j=0;j<bancoRespostas[i].palavras.length;j++){

if(texto.includes(bancoRespostas[i].palavras[j])){

resposta=bancoRespostas[i].resposta
break

}

}

if(resposta!=="") break

}

if(resposta===""){

resposta="Posso ajudar com segurança digital. Pergunte sobre: golpes, senhas, phishing, WhatsApp clonado, sites falsos ou como denunciar crimes digitais."

}

let chat=document.getElementById("chat")

chat.innerHTML += "<br><b>Você:</b> " + texto
chat.innerHTML += "<br><b>Assistente:</b> " + resposta

document.getElementById("msg").value=""

}