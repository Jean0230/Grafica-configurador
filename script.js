function whats(produto){

let mensagem =
"Olá! Gostaria de um orçamento para: " + produto

let url =
"https://wa.me/5567981020638?text=" + encodeURIComponent(mensagem)

window.open(url)

}

function atualizarCarimbo(){

let linha1 = document.getElementById("linha1").value
let linha2 = document.getElementById("linha2").value
let linha3 = document.getElementById("linha3").value

let fonte1 = document.getElementById("fonte1").value
let fonte2 = document.getElementById("fonte2").value
let fonte3 = document.getElementById("fonte3").value

let resultado =
"<span style='font-family:"+fonte1+"'>" + linha1 + "</span><br>" +
"<span style='font-family:"+fonte2+"'>" + linha2 + "</span><br>" +
"<span style='font-family:"+fonte3+"'>" + linha3 + "</span>"

document.getElementById("carimbo").innerHTML = resultado

}
function baixarCarimbo(){

let carimbo = document.getElementById("carimbo")

html2canvas(carimbo).then(function(canvas){

let link = document.createElement("a")

link.download = "carimbo.png"
link.href = canvas.toDataURL()

link.click()

})

}

function mudarFonte(){

let fonte = document.getElementById("fonte").value
let carimbo = document.getElementById("carimbo")

if(fonte == "Disney"){
carimbo.style.fontFamily = "Disney"
}
else if(fonte == "Waltograph"){
carimbo.style.fontFamily = "Waltograph"
}
else{
carimbo.style.fontFamily = fonte
}

}

function enviarWhats()
{

let linha1 = document.getElementById("linha1").value.toUpperCase()
let linha2 = document.getElementById("linha2").value.toUpperCase()
let linha3 = document.getElementById("linha3").value.toUpperCase()
let tamanho = document.getElementById("tamanho").value

let mensagem =
"Olá! Gostaria de um orçamento para o seguinte carimbo:%0A%0A" +
"Tamanho: " + tamanho + "%0A%0A" +
linha1 + "%0A" +
linha2 + "%0A" +
linha3

let url =
"https://wa.me/5567981020638?text=" + mensagem

window.open(url)

}


