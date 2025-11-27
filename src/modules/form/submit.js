import dayjs from "dayjs";
import { newSchedule, scheduleNew } from "../../services/newSchedule";
import { allSchedules } from "../../services/allSchedules";
import { scheduleDay } from "../schedules/load";
import { sanitizePhone, formatPhone, isValidPhone } from "../../services/validateNumber";
import { sanitizeName } from "../../services/validateString";



const form = document.querySelector("form"); 

const inputToday = dayjs(new Date()).format('YYYY-MM-DD'); 


const ownerName = document.getElementById("ownerName"); 
const petName = document.getElementById("petName"); 
const ownerNumber = document.getElementById("ownerNumber"); 
const servicesDescription = document.getElementById("servicesDescription");  
const selectedFormDate = document.getElementById("formDate"); 
const selectedHour = document.getElementById("formHour"); 



selectedFormDate.value = inputToday; 
selectedFormDate.min = inputToday;


// Máscara enquanto digita
ownerNumber.addEventListener("input", () => {
    ownerNumber.value = formatPhone(ownerNumber.value);
});

ownerName.addEventListener("input", () => {
    ownerName.value = sanitizeName(ownerName.value)
}); 

petName.addEventListener("input", () => { 
    petName.value = sanitizeName(petName.value); 
}); 

form.onsubmit = async (event) => { 
    event.preventDefault(); 

    try {
        //Nome do cliente
        const name = ownerName.value.trim(); 
        if(!name) {
            return alert('Obrigatório informar o nome do tutor!')
        };
        const pet = petName.value.trim(); 
        if(!pet) {
            return alert('Obrigatório informar o nome do pet!')
        }; 
        const number = ownerNumber.value.trim(); 
        if(!number) {
            return alert('Obrigatório informar o número!')
        }
        if(!isValidPhone(number)) {
            alert("Telefone inválido. Use DDD + número com 9 dígitos. Ex: (61) 98765-4321");
            ownerNumber.focus();
            return;
        }
        const phoneDigits = sanitizePhone(number); 
        const service = servicesDescription.value.trim(); 
        if(!service) {
            return alert ('Obrigatório escrever a descrição do serviço!');
        }
        const date = selectedFormDate.value
        if(!date) {
            return alert ('Obrigatório selecionar uma Data!');
        }
        const hour = selectedHour.value; 
        if(!hour) {
            return alert ('Obrigatório passar uma hora!')
        }

        const when = `${date} ${hour}`;
        const id = new Date().getTime().toString(); 

        console.log(dayjs(hour))

        const schedules = await allSchedules(); 

        const conflict = schedules.find((schedule) => schedule.when === when);

        if(conflict){
            return alert('Data e horário não disponíveis!')
        }


        await newSchedule({
            id, 
            name, 
            pet,
            phoneDigits,
            service,
            when
        }); 


        document.getElementById("openModal").checked = false; 
        
        form.reset(); 
        selectedFormDate.value = inputToday; 

        await scheduleDay()
        
    } catch (err) {
        alert('Erro ao enviar o formulário!')
        console.log('ERRO', err); 
    }

}