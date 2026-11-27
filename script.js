
const form = document.getElementById("studentForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const course = document.getElementById("course").value;

    result.innerHTML = `
        <h3>Registration Successful!</h3>
        <p>Welcome, ${name}!</p>
        <p>Email: ${email}</p>
        <p>Phone: ${phone}</p>
        <p>Course: ${course}</p>
    `;

    form.reset();
});
