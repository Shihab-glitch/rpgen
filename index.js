const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let k = characters.length
let genPass01 = document.getElementById("gp01")
let genPass02 = document.getElementById("gp02")

function gen01() {
    let v = ""
    for (let i=1; i<=15; i++)
    {
        for (let j=0; j<k ; j++)
        {
            meh = characters[Math.floor(Math.random()*k)]
        }
        v += meh
    }
    return v
}

function gen02() {
    let w = ""
    for (let l=1; l<=15; l++)
    {
        for (let m=0; m<k ; m++)
        {
            moo = characters[Math.floor(Math.random()*k)]
        }
        w += moo
    }
    return w
}

function g01() {genPass01.textContent = gen01()}
function g02() {genPass02.textContent = gen02()}