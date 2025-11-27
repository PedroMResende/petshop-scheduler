import { apiConfig } from "./apiConfig";
import dayjs from "dayjs";

export async function scheduleFetchByDay(date) {
    try { 
        const response = await fetch(`${apiConfig.baseURL}/schedules`); 
        const data = await response.json(); 

        const dailySchedule = data.filter((schedule) =>  
            dayjs(schedule.when).isSame(dayjs(date), "day")
        ); 
        return dailySchedule; 

    } catch(err) {
        console.log(err);
        alert('Não foi possível buscar os agendamentos por dia'); 
    }
}