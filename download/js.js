function webcam(){
navigator.mediaDevices.getUserMedia({video: true}).then(stream => {
document.getElementById("webcam").srcObject=stream
})
}
function webcamAudio(){
navigator.mediaDevices.getUserMedia({video: true, audio: true}).then(stream => {
document.getElementById("webcam").srcObject=stream
})
}
function helpwebcam(){
console.log("webcam() para monstrar a webcam sem audio")
console.log("webcamAudio() para monstrar a webcam com audio")
console.log("só funciona em https, localhost ou file:///")
}
function editar(Boolean){
document.body.contentEditable=Boolean
}
function recaptcha(depois){
var checkbox = document.createElement("input")
checkbox.type="checkbox"
document.getElementById("result").appendChild(checkbox)
checkbox.addEventListener("change", () => {
if (checkbox.checked) {
document.body.innerHTML+=depois
}
})
}
function copiar(texto){
navigator.clipboard.writeText(texto)
}
function dizer(texto){
console.log(texto)
}
function background(cor){
document.body.style.background=cor
}
const calc={
somar(primeiro,segundo){
console.log(primeiro+segundo)
},
multiplicar(primeiro,segundo){
console.log(primeiro*segundo)
},
dividir(primeiro,segundo){
console.log(primeiro/segundo)
},
subtrair(primeiro,segundo){
console.log(primeiro-segundo)
},
}
function assistente(lingua){
var fala=new SpeechRecognition()
fala.onresult=(event)=>{
var resultados=event.results[0][0].transcript
alert("digitaste: "+resultados)
}
fala.lang=lingua
fala.start()
}
class personagem {
    constructor(nome,idade,sexo) {
        this.nome=nome
		this.idade=idade
		this.sexo=sexo
    }
	aIdade(){
		console.log("o vosso personagem tem de idade: "+this.idade+" anos.")
	}
	oSexo(){
		console.log("o vosso personagem tem o sexo: "+this.sexo)
	}
	oNome(){
		console.log("o vosso personagem chamasse: "+this.nome)
	}
}
class dado {
    constructor(dado,valor) {
        this.dado=dado
        this.valor=valor
    }
    guardar(){
        localStorage.setItem(this.dado,this.valor)
   }
   ver(){
	   console.log("o vosso dado tem o nome: "+this.dado+", e o valor é: "+this.valor+".")
   }
}
function ver(dado){
console.log("o dado tem: "+localStorage.getItem(dado))
}
function hack(){
debugger
}
function remover(dado){
localStorage.removeItem(dado)
}
  customElements.define('red-color', class extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' }).appendChild(
        Object.assign(document.createElement('span'), {
          textContent: this.textContent,
          style: 'color:red'
        })
      )
      this.textContent = ''
    }
  })
  customElements.define('blue-color', class extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' }).appendChild(
        Object.assign(document.createElement('span'), {
          textContent: this.textContent,
          style: 'color:blue'
        })
      )
      this.textContent = ''
    }
  })
  customElements.define('green-color', class extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' }).appendChild(
        Object.assign(document.createElement('span'), {
          textContent: this.textContent,
          style: 'color:green'
        })
      )
      this.textContent = ''
    }
  })
customElements.define('background-red-of-text', class extends HTMLElement {
  constructor() {
    super()
    const span = document.createElement('span')
    span.textContent = this.textContent
    span.style.background = 'red'

    const shadow = this.attachShadow({ mode: 'open' })
    shadow.appendChild(span)

    this.textContent = ''
  }
})
async function filmar(){
var stream=await navigator.mediaDevices.getDisplayMedia()
var recorder=new MediaRecorder(stream)
var chucks=[]
recorder.ondataavailable=e=>chucks.push(e.data)
recorder.onstop=()=>{
	var blob=new Blob(chucks, {type: "video/webm"})
	var url=URL.createObjectURL(blob)
	document.getElementById("webcam").src=url
}

recorder.start()
}
function números(número){
for (let index=0; index < número; index++){
    console.log(index)
  }
}
function moedas(número){
return new Intl.NumberFormat("pt-pt", {style: "currency", currency: "EUR"}).format(número)
}
function lista(){
return new Intl.ListFormat("pt-pt", {style: "long", type: "conjunction"}).format([...arguments].map(String))
}
function beepstart(tempo){
var ctx=new AudioContext()
var osc=ctx.createOscillator()
var gain=ctx.createGain()
osc.type="sine"
osc.frequency.value=880
osc.connect(gain)
gain.connect(ctx.destination)
gain.gain.value=6
osc.start()
osc.stop(ctx.currentTime + tempo)
}
function speak(texto, lingua){
var speak=new SpeechSynthesisUtterance(texto)
speak.lang=lingua
speak.voice=speechSynthesis.getVoices().find(voz => voz.lang===langua)
speechSynthesis.speak(speak)
}
function tilematrix(carte){
for (let y=0; y<carte.length; y++){
for (let x=0; x<carte[y].length; x++){
var agora=carte[y][x]
if (agora===1){
console.log("parade")
}
if (agora===0){
console.log("passagem")
}
if (agora===2){
console.log("saida")
}
if (agora===3){
console.log("porta com chave")
}
if (agora===4){
console.log("spawn")
}
if (agora==6){
console.log("mar")
}
if (agora===7){
console.log("chave")
}
}}}
function jogar(mapa) {
const canvas = document.getElementById("pong")
const ctx = canvas.getContext("2d")
const tamanhoTile = 40
let inventario = []
let playerX = 0
let playerY = 0
for (let y = 0; y < mapa.length; y++) {
for (let x = 0; x < mapa[y].length; x++) {
if (mapa[y][x] === 4) {
playerX = x
playerY = y
}
}
}
function renderizar() {
ctx.clearRect(0, 0, canvas.width, canvas.height)
for (let y = 0; y < mapa.length; y++) {
for (let x = 0; x < mapa[y].length; x++) {
let tile = mapa[y][x]
if (tile === 1) ctx.fillStyle = "#333"
else if (tile === 0) ctx.fillStyle = "#ddd"
else if (tile === 2) ctx.fillStyle = "#2ecc71"
else if (tile === 3) ctx.fillStyle = "#e67e22"
else if (tile === 4) ctx.fillStyle = "#ddd"
else if (tile === 6) ctx.fillStyle = "#1abc9c"
else if (tile === 7) ctx.fillStyle = "#f1c40f"
ctx.fillRect(x * tamanhoTile, y * tamanhoTile, tamanhoTile, tamanhoTile)
if (tile === 7) {
ctx.fillStyle = "black"
ctx.fillRect(x * tamanhoTile + 15, y * tamanhoTile + 15, 10, 10)
}
}
}
ctx.fillStyle = "yellow"
ctx.beginPath()
ctx.arc(playerX * tamanhoTile + 20, playerY * tamanhoTile + 20, 15, 0, Math.PI * 2)
ctx.fill()
}
window.onkeydown = function(e) {
let pX = playerX
let pY = playerY
if (e.key === "ArrowRight") pX++
if (e.key === "ArrowLeft") pX--
if (e.key === "ArrowUp") pY--
if (e.key === "ArrowDown") pY++
if (mapa[pY] !== undefined && mapa[pY][pX] !== undefined) {
let destino = mapa[pY][pX]
if (destino === 7) {
inventario.push("Chave")
mapa[pY][pX] = 0
playerX = pX
playerY = pY
}
else if (destino === 3) {
if (inventario.includes("Chave")) {
mapa[pY][pX] = 0
playerX = pX
playerY = pY
} else {
alert("Precisas da chave!")
}
}
else if (destino === 2) {
alert("Ganhaste!")
playerX = pX
playerY = pY
}
else if (destino !== 1) {
playerX = pX
playerY = pY
}
}
renderizar()
}
renderizar()
}
function multiplic(lista, número){
return lista.map(number => number*número)
}
function par(lista){
return lista.filter(number => number%2==0)
}
function impare(lista){
return lista.filter(number => number%2!==0)
}
function savejsonstorage(nome, data){
localStorage.setItem(nome, JSON.stringify(data))
}
function objectstorage(storagename){
return JSON.parse(localStorage.getItem(storagename))
}
function transformar(texto){
document.getElementById("test").innerText=texto
}
const filescan = {
element(){
var input=document.createElement("input")
input.type="file"
input.id="scanfile"
document.body.appendChild(input)
},
scan(){
if (document.getElementById("scanfile")){
if (document.getElementById("scanfile").files[0]){
var ficheiro=document.getElementById("scanfile").files[0]
var reader=new FileReader()
reader.onload = function(event){
var url=event.target.result
if (ficheiro.type=="image/png" || ficheiro.type=="image/jpeg"){
var preview=document.createElement("img")
preview.src=url
preview.id="preview"
document.getElementById("result").appendChild(preview)
}
if (ficheiro.type=="video/mp4" || ficheiro.type=="video/webm"){
var preview=document.createElement("video")
preview.src=url
preview.controls=true
document.getElementById("result").appendChild(preview)
}
if (ficheiro.type=="application/pdf"){
var preview=document.createElement("iframe")
preview.src=url
document.getElementById("result").appendChild(preview)
}
}
reader.readAsDataURL(ficheiro)
}else{
alert("nheuma imagem selecionada")
}
}else{
alert("nheum elemento <input type=\"file\" id=\"scanfile\"> existe")
}
}
}
const montagem={
start(){
var preview=document.getElementById("preview")
var resultContainer=document.getElementById("result")
var canvas=document.createElement("canvas")
canvas.id="montage"
canvas.width=preview.width
canvas.height=preview.height
resultContainer.appendChild(canvas)
var ctx=canvas.getContext("2d")
ctx.drawImage(preview,0,0,canvas.width,canvas.height)
},
head(color){
var canvas=document.getElementById("montage")
var ctx=canvas.getContext("2d")
ctx.beginPath()
ctx.arc(10,0,5,0,Math.PI*2)
ctx.fillStyle=color
ctx.fill()
ctx.closePath()
ctx.beginPath()
ctx.arc(20,0,5,0,Math.PI*2)
ctx.fill()
ctx.closePath()
ctx.beginPath()
ctx.arc(15,10,5,0,Math.PI)
ctx.strokeStyle=color
ctx.stroke()
ctx.closePath()
},
circlestroke(x,y,raio,cor){
var canvas=document.getElementById("montage")
var ctx=canvas.getContext("2d")
ctx.beginPath()
ctx.arc(x,y,raio,0,Math.PI*2)
ctx.closePath()
ctx.strokeStyle=cor
ctx.stroke()
},
circlefill(x,y,raio,cor){
var canvas=document.getElementById("montage")
var ctx=canvas.getContext("2d")
ctx.beginPath()
ctx.arc(x,y,raio,0,Math.PI*2)
ctx.fillStyle=cor
ctx.fill()
ctx.closePath()
},
texto(texto,x,y,cor){
var canvas=document.getElementById("montage")
var ctx=canvas.getContext("2d")
ctx.textBaseline="top"
ctx.fillStyle=cor
ctx.font="bold 25px sans-serif"
ctx.fillText(texto,x,y)
}
}
function pong(){
var canvas=document.getElementById("pong")
var ctx=canvas.getContext("2d")
var x = canvas.width / 2
var y = canvas.height / 2
var dy=4
var dx=4
function pong() {
ctx.clearRect(0, 0, canvas.width, canvas.height)
ctx.beginPath()
ctx.arc(x, y, 20, 0, Math.PI * 5)
ctx.fillStyle = "#00f"
ctx.fill()
ctx.closePath()
if (x + dx > canvas.width - 20 || x + dx < 20) {
dx = -dx
}
if (y + dy > canvas.height - 20 || y + dy < 20) {
dy = -dy
}
x += dx
y += dy
requestAnimationFrame(pong)
}
pong()
}
function gigantimage(){
var canvas=document.createElement("canvas")
var preview=document.getElementById("preview")
canvas.width=10000
canvas.height=10000
document.body.appendChild(canvas)
var ctx=canvas.getContext("2d")
ctx.drawImage(preview, 0, 0, canvas.width, canvas.height)
}
function fakelink(){
var link=URL.createObjectURL(new Blob([`
<span id="link" onclick="alert('your pc is hacked by notch')">https://www.minecraft.net</span>
<style>
#link {
color: blue;
cursor: pointer;
}
#link:hover{
text-decoration: underline;
}
</style>
`], {type: "text/html"}))
var p=document.createElement("p")
p.innerHTML=`vaia em <a href=${link} target="_blank">${link}</a>`
document.getElementById("result").appendChild(p)
}
function mover(){
addEventListener("mousemove", function(e){
var x=e.pageX
var y=e.pageY
document.getElementById("test").style.transform = `translate(${x+15}px, ${y+15}px)`
})
}
function abrirjanelaescrita(texto){
var janela=open()
janela.document.write(`<p>${texto}</p>`)
}
function circulo(){
var tempo=performance.now() / 500
var xf=Math.cos(tempo)
var yf=Math.sin(tempo)
var x=1+(xf*40)
var y=1+(yf*40)
document.getElementById("result").style.transform=`translate(${x}px, ${y}px)`
parar=requestAnimationFrame(circulo)
}
function write(texto){
var text=document.createElement("p")
text.innerText=texto
document.getElementById("result").appendChild(text)
}
function clear(){
document.getElementById("result").innerHTML=""
}
function droptext(){
document.getElementById("test").addEventListener('dragover', (e) => {
e.preventDefault()
})
document.getElementById("test").addEventListener('drop', (e) => {
e.preventDefault()
var dados=e.dataTransfer.getData("text")
if (dados){
alert(dados)
}
})
}
function dropfile(){
document.getElementById("test").addEventListener('dragover', (e) => {
e.preventDefault()
})
document.getElementById("test").addEventListener('drop', (e) => {
e.preventDefault()
var file=e.dataTransfer.files[0]
if (file){
var reader=new FileReader()
reader.onload = (e) => {
var filecontent=e.target.result
alert(filecontent)
}
reader.readAsText(file)
}
})
}

function testarvelocidade(comando){
var agora=performance.now()
comando()
var fim=performance.now()
console.log("Demorou: " + (fim-agora) + "microssegundos")
}
async function modificarficheiro(texto) {
var [fileHandle] = await showOpenFilePicker()
var writable = await fileHandle.createWritable()
await writable.write(texto)
await writable.close()
}
async function verconteudo(){
var [handle]=await showOpenFilePicker()
var file=await handle.getFile()
var text=await file.text()
return text
}
function tradutormaluco(texto){
var dicionario={
"e": "vspçqn qovn",
"b": "vaefjvinj din evnefaeivçcbvçzfibiijzn",
"q": "àçzebj,zkoanj bvaeojcnzofdczhfv zlfoeboidnlzq",
"a": " Hacker in action ",
"g": " Your pc is hacked ",
"d": "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!",
"t": " I like \"t\" "
}
return texto.split("").map(char => dicionario[char] || char).join("")
}
function tradutor(json, texto){
console.log(texto.split(" ").map(palavra => json[palavra] || palavra).join(" "))
}
function ajudaJS(){
console.log("editar(um valor Boolean true ou falso) para se é posivel editar (normalmente em inherit)")
console.log("recaptcha(para fazer um reCAPTCHA com no final o codigo html posto)")
console.log("copiar(um texto para copiar, ATENCÃO: se nao pores num botao html nao vai funcionar por causa de as regras do navigador e tambem nao podes por no about:blank)")
console.log("dizer(para dizer um texto)")
console.log("background(para a cor do background)")
console.log("calc.o tipo de calculo(o primeiro numbro, o segundo numbro)")
console.log("assestente(a lingua) para ele dizer o que disseste como um assestente vocal")
console.log("new personagem(nome,idade,sexo) para criar um personagem!!!")
console.log("depois de ter o vosso personagem virtual digite no final do comando ou se criou uma variavel com var entao variavel.oNome() ou variavel.aIdade() ou por fim variavel.oSexo()")
console.log("filmar() para filmar o que escolhes, bom filme")
console.log("números(um número) para dizer os números todos até esse número")
console.log("moedas(um número) para por em dinheiro, para outros comandos")
console.log("hack() para fazer uma pausa no debugger")
console.log("beepstart(tempo) para fazer um bip com os segundos que puzeste no tempo")
console.log("speak(texto, lingua) para dizer o texto que puzeste com a lingua que puzeste no ligua")
console.log("abrirjanelaescrita(texto) para abrir uma nova janela com o texto que tu escreveste")
console.log("tradutor(json, texto) para traduzir o texto, e a tradução é basiada no json que puzeste.")

console.group("tilematrix:")
console.log("tilematrix(carta) para ver a sala que contruiste com o seguinte codigo:")
console.log("0=passagem")
console.log("1=parede")
console.log("2=saida")
console.log("3=porta com chave")
console.log("4=spawn")
console.log("6=mar")
console.log("7=chave")
console.log("jogar(carta) para entrar no jogo que fizeste e que verifiquaste com o tilematrix")
console.groupEnd()

console.group("tradutormaluco:")
console.log("tradutormaluco(texto) para tranformar um texto que puzeste numa maluquisse (e tambem pode ser usado com outros comandos) com o seguinte código:")
console.log("e=vspçqn qovn")
console.log("b=vaefjvinj din evnefaeivçcbvçzfibiijzn")
console.log("q=àçzebj,zkoanj bvaeojcnzofdczhfv zlfoeboidnlzq")
console.log("a= Hacker in action ")
console.log("g= Your pc is hacked ")
console.log("d=!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")
console.log("t= I like \"t\" ")
console.groupEnd()

console.group("Comandos com sintaxe esquesita:")
console.log("testarvelocidade(() => comando) para testar a velocidade que o navigador usa a efetuar um comando em microssegundos (em o executando)")
console.log("await verconteudo() para ver o conteudo de um ficheiro, utiliza-se com outros comandos, exemplo write(await verconteudo())")
console.groupEnd()

console.log("multiplic(lista, número) para modificar todos os elementos da lista que puzeste no lista por o número que puzeste no número, para comandos")
console.log("par(lista) para so guardar todos os números pares na nova lista que ele faz, para comandos")
console.log("impare(lista) para so guardar todos os números impares na nova lista que ele faz, para comandos")
console.log("pong() para fazer uma animação do famoso jogo pong")
console.log("modificarficheiro(texto) para modificar um ficheiro com o texto que puzeste")

console.group("filescan:")
console.log("filescan.element() para criar um elemento que analiza os ficheiros")
console.log("filescan.scan() para scanear um ficheiro dos seguintes formatos:")
console.log("mp4")
console.log("png")
console.log("jpeg")
console.log("webm")
console.log("pdf")
console.log("gigantscale() para aumentar muito o tamanho da imagem")
console.groupEnd()

console.group("montagem:")
console.log("montagem.start() cria uma copia da imagem do filescan com filescan.scan() e podes por as seguintes montagens depois:")
console.log("montagem.head() cria uma cabeca na imagem")
console.log("montagem.circlestroke(x, y, raio, cor) cria uma circunferencia com o x e o y que puzeste, o raio que puzeste e a cor que puzeste")
console.log("montagem.circlefill(x, y, raio, cor) cria um circulo com o x e o y que puzeste, o raio que puzeste e a cor que puzeste")
console.log("montagem.texto(texto, x, y, cor) cria um texto com o texto que puzeste, o x e o y que puzeste e com a cor que puzeste")
console.groupEnd()

console.group("elementos:")
console.log("mover() para o elemento testa seguir o teu mouse")
console.log("transformar(texto) para transofrma o texto do elemento testa em um outro texto")
console.log("circulo() para fazer rodar tudo o que ja puzeste no site (que seja com filescan, com montagem ou com write)")
console.log("write(texto) para escrever o que puzeste")
console.log("clear() para apagar o que criaste (que seja com filescan, com montagem ou com write)") 
console.log("droptext() para por o texto que dropaste no ecrã")
console.log("dropfile() para por o texto do ficheiro que dropaste no ecrã")
console.groupEnd()

console.log("ATENCÃO: comeca a contar do 0 o que quer dizer que se queres até 10 entao é 11!!!")
console.group("dados:")
console.log("new dado(o nome, o valor) para criar um dado")
console.log("ver(dado) para ver o dado")
console.log("remover(dado) para remover ele")
console.log("savejsonstrorage(nome, data) para guaradar o contiudo de um objecto com o nome que puzeste no nome e o json que puzeste na data")
console.log("objectstorage(storagename) para ver o json que guardaste com o nome que puzeres no storagename, para outros comandos")
console.groupEnd()
console.log('ATENCÃO: texto entre aspas "" numbros sem aspas 123 e comandos sem aspas "" mas nao por comandos dentro dos comandos ja criados porque pode fazer confusoes 😵‍💫😵‍💫, menos com os indicados!!!')
}
function ajudaHTML(){
console.group("cores:")
console.log("<blue-color>, para a cor azul;\n<red-color> para a cor vermelha;\n<green-color> para a cor verde")
console.groupEnd()
}
