document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        doctor: document.getElementById("doctor").value,
        date: document.getElementById("date").value
    };

    fetch("http://localhost:3000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.text())
    .then(data => alert(data))
    .catch(err => console.log(err));
});
