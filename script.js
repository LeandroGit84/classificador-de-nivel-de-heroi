const inputHeroi = document.getElementById('input-heroi')
const inputXp = document.getElementById('input-xp')
const sectionPrimary = document.getElementById('section-primary')
let sectionAsideP = document.getElementById('section-aside-p').value



let nivel = ""


function avaliar() {
    if (inputXp.value > 30 && inputXp.value < 150) {

        nivel = 1

    } else if (inputXp.value > 150 && inputXp.value <= 300) {

        nivel = 2

    } else if (inputXp.value > 300 && inputXp.value <= 400) {

        nivel = 3

    } else if (inputXp.value > 400 && inputXp.value <= 500) {

        nivel = 4

    } else if (inputXp.value > 500 && inputXp.value <= 700) {

        nivel = 5

    } else if (inputXp.value > 700 && inputXp.value <= 800) {

        nivel = 6

    } else if (inputXp.value > 800 && inputXp.value <= 900) {

        nivel = 7

    } else if (inputXp.value > 900 && inputXp.value <= 1000) {

        nivel = 8

    } else if (inputXp.value > 1000 && inputXp.value <= 1300) {

        nivel = 9

    } else if (inputXp.value >= 1301) {

        nivel = 10

    } else {
        nivel = 0
        sectionAsideP = "Nivel primário, ganhe mais XP para iniciar a contagem de níveis"

    }

    sectionPrimary.innerHTML = `


       <div class="section-primary-da-imagem">
          
          </div>

          <div class="section-aside">
            <p>Heroi : ${inputHeroi.value} </p>
            <h1>Nivel : ${nivel}</h1>
            
            <p id="section-aside-p">${sectionAsideP}</p>
            <p id="section-aside-p">Que a força esteja com você</p>
          </div>



` ;
    console.log(nivel)



}