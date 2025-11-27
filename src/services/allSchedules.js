import { apiConfig } from "./apiConfig";

export async function allSchedules() { 
    try {
        const response = await fetch(`${apiConfig.baseURL}/schedules`); 
        return await response.json(); 
    } catch (err) {
        console.log(err); 
        alert('Erro ao carregar os agendamentos'); 
    }
}