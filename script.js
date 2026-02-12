function showRegister() {
    document.getElementById("home").style.display = "none";
    document.getElementById("register").style.display = "block";
}

function showBlood() {
    document.getElementById("register").style.display = "none";
    document.getElementById("blood").style.display = "block";
}

// Sample Donor Data
const donors = {
    "O+": [
        {name: "Ravi", phone: "9876543210", city: "Hyderabad"},
        {name: "Sneha", phone: "9123456780", city: "Warangal"}
    ],
    "A+": [
        {name: "Rahul", phone: "987544356", city: "guntur"}
    ],
    "B+": [
        {name: "Anitha", phone: "9888888888", city: "Karimnagar"}
    ],
    "AB+":[
        {name:"pavani",phone:"123345566",city:"karimnagar"}
    ],
};

function showDonors(group) {
    document.getElementById("donorTitle").innerText = "Available Donors for " + group;
    const list = document.getElementById("donorList");
    list.innerHTML = "";

    if (donors[group]) {
        donors[group].forEach(donor => {
            list.innerHTML += `
                <div class="donor-card">
                    <b>Name:</b> ${donor.name}<br>
                    <b>Phone:</b> ${donor.phone}<br>
                    <b>City:</b> ${donor.city}
                </div>
            `;
        });
    } else {
        list.innerHTML = "<p>No donors available.</p>";
    }
}
function goHome() {
    document.getElementById("home").style.display = "block";
    document.getElementById("register").style.display = "none";
    document.getElementById("blood").style.display = "none";
}
function goHome() {
    document.getElementById("home").style.display = "block";
    document.getElementById("register").style.display = "none";
    document.getElementById("blood").style.display = "none";
}

function toggleMenu() {
    const menu = document.getElementById("menuBox");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

function openHelp() {
    alert("Help section coming soon ❓");
}

function openFeedback() {
    alert("Feedback form coming soon 📝");
}

function openAbout() {
    alert("About Us:\nBlood Donor Finder helps save lives ❤️");
}

/* CLOSE MENU WHEN CLICKING OUTSIDE */
document.addEventListener("click", function (event) {
    const menu = document.getElementById("menuBox");
    const button = document.querySelector(".menu-btn");

    if (!menu.contains(event.target) && !button.contains(event.target)) {
        menu.style.display = "none";
    }
});

