import {scheduleFetchByDay} from "../../services/scheduleFetchByDay"; 
import { schedulesShow } from "../schedules/show";

const selectedDate = document.getElementById("scheduleDate"); 



export async function scheduleDay() { 
    const date = selectedDate.value; 
    const dailySchedule = await scheduleFetchByDay(date); 
    schedulesShow(dailySchedule); 
    selectedDate.addEventListener("change", scheduleDay)
    
    
}

