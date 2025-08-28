import React, {useState, useEffect} from "react";
function Card() {

    const [time, setTime] = useState(new Date());

    useEffect( () => {
        const intervalId = setInterval( () => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(intervalId);
        }
    }, []);

    function formatTime() {
        let hours = time.getHours();
        const minutes = padZero(time.getMinutes());
        const seconds = padZero(time.getSeconds());
        const meridim = hours > 12 ? "PM" : "AM";

        hours = padZero(hours % 12 || 12);

        return `${hours}:${minutes}:${seconds} ${meridim}`
    }

    function padZero(number) {
        return number < 10 ? '0' + number : number
    }

    return(
                <div>
                    <span>{formatTime()}</span>
                </div>

    );

}

export default Card