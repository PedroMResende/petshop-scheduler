import { apiConfig } from "./apiConfig";

export async function deleteSchedule(id) {

    try {
        const url = `${apiConfig.baseURL}/schedules/${id}`; 
        console.log(url); 
        await fetch(url, {
            method: 'DELETE'
        }); 
        alert('Agendamento removido com sucesso.');
        
    } catch(err) {
        console.log(err); 
        alert('Não foi possível remover o agendamento'); 
    }
}