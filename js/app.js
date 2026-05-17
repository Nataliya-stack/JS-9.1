const meses = [ 
    { numeroMes: 1, mesLetra: 'ENERO', numeroDias: 31 },
    { numeroMes: 2, mesLetra: 'FEBRERO', numeroDias: 28 },
    { numeroMes: 3, mesLetra: 'MARZO', numeroDias: 31 },
    { numeroMes: 4, mesLetra: 'ABRIL', numeroDias: 30 },
    { numeroMes: 5, mesLetra: 'MAYO', numeroDias: 31 },
    { numeroMes: 6, mesLetra: 'JUNIO', numeroDias: 30 },
    { numeroMes: 7, mesLetra: 'JULIO', numeroDias: 31 },
    { numeroMes: 8, mesLetra: 'AGOSTO', numeroDias: 31 },
    { numeroMes: 9, mesLetra: 'SEPTIEMBRE', numeroDias: 30 },
    { numeroMes: 10, mesLetra: 'OCTUBRE', numeroDias: 31 },
    { numeroMes: 11, mesLetra: 'NOVIEMBRE', numeroDias: 30 },
    { numeroMes: 12, mesLetra: 'DICIEMBRE', numeroDias: 31 },
]
   
const INPUT = document.getElementById("mes");   
const RESPONDA = document.getElementById("responda"); 

    INPUT.addEventListener('keydown', function(event) {
          if (event.key === 'Enter') {
          result();
        }
    });

function result() {    
    const MES = parseInt(INPUT.value);

    const indice = meses.findIndex(mes => mes.numeroMes === MES);
   
    if (indice !== -1) {
        const mesEncontrado = meses[indice];
        RESPONDA.innerHTML = `El mes <b><span style="color: #ffffff; text-shadow: 0 0 10px #06b6d4, 0 0 20px #06b6d4;">${MES}</span></b> se corresponde con <b><span style="color: #ffffff; text-shadow: 0 0 10px #06b6d4, 0 0 20px #06b6d4; font-style: italic;">${mesEncontrado.mesLetra}</span></b> y tiene <b><span style="color: #ffffff; text-shadow: 0 0 10px #06b6d4, 0 0 20px #06b6d4;">${mesEncontrado.numeroDias}</span></b> días.`;

        RESPONDA.style.color = "#c0202f";                            
    }

    else {
        RESPONDA.textContent = "Erro, escribe por favor numrero correcto entre 1 y 12";
        RESPONDA.style.color = "#76002e";
    }
  
       INPUT.value = '';
}

//if (indice !== -1) {
    // Получаем весь объект целиком через индекс
    //const mesEncontrado = meses[indice]; 
    
    // Теперь берем данные прямо из объекта
    //console.log(mesEncontrado.numeroMes); // Выведет 1
    //console.log(mesEncontrado.mesLetra);  // Выведет 'ENERO'
    //console.log(mesEncontrado.numeroDias); // Выведет 3

// Находим элементы, Получаем актуальные значения 
    //const NUMERO = document.getElementById("numero");
    //const BTN = document.getElementById("btn");
    //const RESPONDA = document.getElementById("responda");

//function result() {
    // 1. Сначала сохраняем текст в переменную
    //let inputNumero = NUMERO.value;


    
    // 3. Проверка (H - 9 букв, P - 5 букв)
    //if (check.length === 9 && check.startsWith('h')) {
        //esBueno = true;
    //} 
    //else if (check.length === 5 && check.startsWith('p')) {
        //esBueno = true;
    //}
//console.log(check, check.length)
    // 4. ВЫВОД (обязательно ДО очистки поля)
    //if (esBueno) {
        //RESPONDA.style.color = "green";
        //RESPONDA.innerHTML = `La palabra "<strong>${inputPalabra}</strong>" es bonita! ✨`;
    //} else {
        //RESPONDA.style.color = "red";
        //RESPONDA.innerHTML = `La palabra "${inputPalabra}" es normal.`;
    //}

    // 5. ОЧИСТКА ПОЛЕЙ (строго в конце)
    //PALABRA.value = "";
    //PALABRA.focus();  
//}

