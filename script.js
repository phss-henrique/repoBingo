/*

document.addEventListener("DOMContentLoaded",()=>{console.log("Perdao")})
variavel = 1;
let lety = 2;
const constante = 3;
meuValor = [variavel,lety, constante]
meuValor.map((i)=>{console.log(`tomale ${i}`)})
addEventListener("click",()=>{alert(meuValor)
})





document.addEventListener("DOMContentLoaded",function(){
    
    const arr = (prompt("Insira dois valores").split('').map(Number)) 
    console.log(arr)})
    
   const one = parseInt(prompt("Digite o first numero"), 10)
    const two = parseInt(prompt("Digite o second numero"), 10)
    console.log(one+two)

    document.addEventListener("DOMContentLoaded", async ()=>{document.getElementById("oioi").innerHTML =one+two})


}) 
*/

/*
let cats = ["2","1", "3", "4"]

for (let i= 0; i < cats.length;i++){
    console.log(cats[i])
}

let catz = ["tchully","pedro","deusa","roberio"]
info = "our family is composed by:"
for (i = 0;i<catz.length -1;i++){
    info+= catz[i] + " and "
}
console.log(info)
*/

/*

const btn = document.querySelector('button')

function random(number){
    return Math.floor(Math.random()*number + 1);
}

function bgChange(e){
    var rnCol = "rgb"+ (random(255)+","+random(255)+","+random(255));
    e.target.style.backgroundColor = rnCol;
    console.log(e)
}

btn.addEventListener("click", (e)=>{e.target.style.backgroundColor = '#000'; })

*/

/*
let meuDocumento = document.querySelector("hgroup")

let objetoInner = meuDocumento.innerHTML;

objetoInner.inn = "aaaaaa"
*/



const foi = new Map()
foi.set("B", [])
foi.set("I", [])
foi.set("N", [])
foi.set("G", [])
foi.set("O", [])


function randomB() {
    res = Math.floor(Math.random() * (15 - 1 + 1) + 1);

    do {
        res = Math.floor(Math.random() * (15 - 1 + 1) + 1);
    } while (foi.get("B").includes(res));

    foi.get("B").push(res)
    return res
}

function randomI() {
    do {
        res = Math.floor(Math.random() * (30 - 16 + 1) + 16);
    }
    while (foi.get("I").includes(res))
    foi.get("I").push(res)
    return res

}

function randomN() {

    do {
        res = Math.floor(Math.random() * (45 - 31 + 1) + 31);
    } while (foi.get("N").includes(res))
    foi.get("N").push(res)
    return res

}

function randomG() {
    do {
        res = Math.floor(Math.random() * (60 - 46 + 1) + 46);
    } while (foi.get("G").includes(res))
    foi.get("G").push(res)
    return res

}

function randomO() {
    do {
        res = Math.floor(Math.random() * (75 - 61 + 1) + 61);
    } while (foi.get("O").includes(res))
    foi.get("O").push(res)
    return res

}

function chamar() {
    res = Math.floor(Math.random() * (5 - 1 + 1) + 1);
    switch (res) {
        case 1:
            const valorB = document.createElement("h1")
            valorB.innerText = randomB().toString()
            document.getElementById("B").appendChild(valorB)
            break

        case 2:
            const valorI = document.createElement("h1")
            valorI.innerText = randomI().toString()
            document.getElementById("I").appendChild(valorI)
            break

        case 3:
            const valorN = document.createElement("h1")
            valorN.innerText = randomN().toString()
            document.getElementById("N").appendChild(valorN)
            break

        case 4:
            const valorG = document.createElement("h1")
            valorG.innerText = randomG().toString()
            document.getElementById("G").appendChild(valorG)
            break

        case 5:
            const valorO = document.createElement("h1")
            valorO.innerText = randomO().toString()
            document.getElementById("O").appendChild(valorO)
            break

    }
}
const btn = document.querySelector('button')

btn.addEventListener("click", chamar)

