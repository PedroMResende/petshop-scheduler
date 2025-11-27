import dayjs from "dayjs";
import { deleteSchedule } from "../../services/deleteSchedule";
import { scheduleDay } from "./load";

const inputToday = dayjs(new Date()).format("YYYY-MM-DD"); 
const selectedScheduleDate = document.getElementById("scheduleDate"); 



selectedScheduleDate.value = inputToday; 
selectedScheduleDate.min = inputToday;


const morningSelector = document.querySelector( ".morningItems"); 
const afternoonSelector = document.querySelector( ".afternoonItems"); 
const nightSelector = document.querySelector (".nightItems"); 

export function schedulesShow(dailySchedules) {
    try {

        morningSelector.innerHTML = ""; 
        afternoonSelector.innerHTML = ""; 
        nightSelector.innerHTML = ""; 

        dailySchedules.forEach((schedule) => {

            
            //bellowCardPart
            const item = document.createElement("div"); 
            //bellowCardPartWrapper
            const wrapper = document.createElement("div");
            //children
            const hour = document.createElement("h1"); 
            const petName = document.createElement("h2"); 
            const ownerName = document.createElement("h3"); 

            //service part
            const serviceBox = document.createElement("div"); 
            const serviceText = document.createElement("h3"); 

            item.setAttribute("data-id", schedule.id); 

            //adicionando as classes
            item.classList.add("belowCardPart"); 
            wrapper.classList.add("belowCardPartWrapper");
            hour.classList.add("label-medium"); 
            petName.classList.add("label-small"); 
            ownerName.classList.add("paragraph-small"); 

            //envelopando hora, pet, dono
            wrapper.append(hour,petName,ownerName);

            //colocando os valores
            hour.textContent = dayjs(schedule.when).format("HH:mm");
            petName.textContent = schedule.pet; 
            ownerName.textContent = "/ " + schedule.name; 

            //envelopando o serviceBox e colocando o valor
            serviceBox.append(serviceText); 
            serviceText.classList.add('paragraph-small');
            serviceText.textContent = schedule.service; 

            //criando a parte de remover
            const removeButton = document.createElement("button"); 
            removeButton.classList.add("paragraph-small");
            removeButton.classList.add("remove-button");
            removeButton.textContent = "Remover agendamento"; 

            removeButton.addEventListener("click", async() => { 
                if(!confirm("Tem certeza que deseja remover o agendamento?")) return ; 
                
                await deleteSchedule(schedule.id); 
                scheduleDay(); 
            })

            item.append(wrapper,serviceBox,removeButton);

            const period = dayjs(schedule.when).hour(); 

            if(period <= 12) {
                morningSelector.appendChild(item);
            } else if (period >= 13 && period <= 18) {
                afternoonSelector.appendChild(item); 
            } else { 
                nightSelector.appendChild(item); 
            };
        }

    );

    if(morningSelector.children.length === 0) { 
        morningSelector.innerHTML = `
            <p class="paragraph-small empty-message">
                Não há agendamentos para o período da manhã  ⛅️.
            </p>
        `
    };

    if(afternoonSelector.children.length === 0) { 
        afternoonSelector.innerHTML = `
            <p class="paragraph-small empty-message">
                Não há agendamentos para o período da tarde 🌤️. 
            </p>
        `
    }

    if(nightSelector.children.length === 0 ) {
        nightSelector.innerHTML = `
            <p class="paragraph-small empty-message">
                Não há agendamentos para o período da noite 🌙. 
            </p>
        `
    }
    } catch (err) {
        console.log(err); 
        console.log('Não foi possível mostrar os agendamentos'); 
    }
}

