import { useEffect } from "react";
import useNotificationStore from "../services/notificationContext";




function showNotification(mode, Content) {
    let liclass = "";
    switch (mode) {
        case "description&title":
            liclass = "title-desc";
            break;
    }
    let notification = document.getElementById("notification");
    // ---------------|creating new li|--------------//
    let li = document.createElement("li");
    li.innerHTML = Content;
    li.setAttribute("class", liclass + " bounceInRight  animated ");
    notification.appendChild(li);
    // ---------------|removing li|--------------//
    setTimeout(function () {
        li.classList.add("bounceOutRight");
    }, 5000);
    setTimeout(function () {
        // li.remove();
    }, 8000);
}



function Notification() {
    const notification = useNotificationStore((state) => state.notifications);

    console.log(notification);

    useEffect(() => {
        showNotification('description&title', 'سلام، این یک تست است!');
    }, []);

    return (
        <ul id="notification">
        </ul>
    )
}

export default Notification