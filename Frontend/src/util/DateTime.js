
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const getDate = (date, time)=>{
        const dateStr=time.toString().length==5?`${date}T${time}:00`:`${date}T${time}`;
        
        //Aug 23, 2025 | 08:30 PM
        
        const eventDate = new Date(dateStr);

        return `${months[eventDate.getMonth()]} ${eventDate.getDate()}, ${eventDate.getFullYear()} | ${get12Format(eventDate.getHours(), eventDate.getMinutes())}`;
        
    }


 const get12Format = (hour, min)=>{

        const minStr = min<10?"0"+min:min;

        if(hour === 0)return `12:${minStr} AM`;

        if(hour > 12)return `${(hour-12)<10?"0"+(hour-12):(hour-12)}:${minStr} PM`;
        
        return `${hour<10?"0"+hour:hour}:${minStr} AM`;
    }

export default getDate;