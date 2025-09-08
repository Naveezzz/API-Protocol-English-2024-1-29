const eventsDiv = document.getElementById("events");
if (eventsDiv) {
    // Load initial events
    fetch("/api/anpr/events")
        .then(res => res.json())
        .then(events => {
            events.reverse().forEach(addEvent);
        });

    // Socket.IO live updates
    const socket = io();
    socket.on('new_event', addEvent);

    function addEvent(event) {
        const div = document.createElement("div");
        div.className = "event";
        div.innerHTML = `
            <img src="${event.image_url}" alt="Plate Image" style="width:90px; border-radius:4px;"/>
            <div>
                <strong>Plate:</strong> ${event.plate}<br>
                <strong>Camera:</strong> ${event.camera_id}<br>
                <strong>Time:</strong> ${event.timestamp ? new Date(event.timestamp).toLocaleString() : ""}
            </div>
        `;
        eventsDiv.prepend(div);
    }
}