const container__main = document.querySelector('.container__main');
const container__buttons = document.querySelector('.clock__buttons')
const clock = document.createElement('h1');
const day = document.createElement('p');
const message_html = document.createElement('p')
const button__light = document.createElement('button')
const button__dark = document.createElement('button')
const hora = new Date().getHours()

container__main.insertAdjacentElement("afterbegin",message_html)
container__main.insertBefore(clock, container__buttons);
container__main.insertBefore(day, message_html)
container__buttons.appendChild(button__dark).textContent = 'Dark'
container__buttons.appendChild(button__light).textContent = 'Light'

button__dark.addEventListener('click', aplicarEstiloDark)
button__light.addEventListener('click', aplicarEstiloLight)
function message(){
    if (hora >= 6 && hora < 12) {
        return "Bom dia";
    } else if (hora >= 12 && hora < 18) {
        return "Boa tarde";
    } else {
        return "Boa noite";
    }
}


function get_time() {
    const current_time = new Date().toLocaleTimeString('pt-br');
    clock.textContent = current_time;
    message_html.textContent = message()
}

function get_day() {
    const data = new Date();
    const dataExtenso = new Intl.DateTimeFormat('pt-BR', {dateStyle: 'full'}).format(data);
    day.textContent = dataExtenso
    

}



function aplicarEstiloDark(){
    document.body.style.display = 'flex';
    document.body.style.flexDirection = 'column';
    document.body.style.alignItems = 'center';
    document.body.style.justifyContent = 'center';
    document.body.style.height = '100vh';
    document.body.style.backgroundColor = 'black'
    document.body.style.color = '#0FFF50'
    document.body.style.margin = '0';
    document.body.style.fontFamily = 'sans-serif';
    
    

};

function aplicarEstiloLight(){
    document.body.style.display = 'flex';
    document.body.style.flexDirection = 'column';
    document.body.style.alignItems = 'center';
    document.body.style.justifyContent = 'center';
    document.body.style.height = '100vh';
    document.body.style.backgroundColor = 'white'
    document.body.style.color = 'black'
    document.body.style.margin = '0';
    document.body.style.fontFamily = 'sans-serif';

};

function atualizar(){
    get_time()
    get_day()
    message()
}


aplicarEstiloLight()

setInterval(atualizar, 1000);


