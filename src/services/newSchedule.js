import {apiConfig} from "./apiConfig"; 

export async function newSchedule({id, name, phoneDigits, pet, service, when}) {
    try {
        await fetch(`${apiConfig.baseURL}/schedules`, {
            method: 'POST', 
            headers: {
                "Content-type" : "application/json"
            }, 
            body: JSON.stringify({id,name, pet,phoneDigits, service, when})
        }); 
        alert("Agendamento realizado com sucesso!")
    } catch(err) {
        console.log(err); 
        alert('Não foi possível realizar o agendamento, tente mais tarde');
    }
}