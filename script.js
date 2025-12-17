// Store selected row for edit
let selectedRow = null;

// Load data from localStorage when page loads
let users = JSON.parse(localStorage.getItem("users")) || [];
displayData();

/* =========================
   CREATE & UPDATE
========================= */
function addData() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let mobile = document.getElementById("mobile").value;

    // Validation
    if (name === "" || email === "" || age === "" || mobile === "") {
        alert("Please fill all fields");
        return;
    }

    if (selectedRow === null) {
        // CREATE
        users.push({ name, email, age, mobile });
    } else {
        // UPDATE
        users[selectedRow] = { name, email, age, mobile };
        selectedRow = null;
    }

    // Save to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    clearForm();
    displayData();
}

/* =========================
   READ
========================= */
function displayData() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    users.forEach((user, index) => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = user.name;
        row.insertCell(1).innerHTML = user.email;
        row.insertCell(2).innerHTML = user.age;
        row.insertCell(3).innerHTML = user.mobile;

        row.insertCell(4).innerHTML = `
            <button onclick="editData(${index})">Edit</button>
            <button onclick="deleteData(${index}, this)">Delete</button>
        `;
    });
}

/* =========================
   EDIT (UPDATE START)
========================= */
function editData(index) {
    selectedRow = index;

    document.getElementById("name").value = users[index].name;
    document.getElementById("email").value = users[index].email;
    document.getElementById("age").value = users[index].age;
    document.getElementById("mobile").value = users[index].mobile;
}

/* =========================
   DELETE (WITH ANIMATION)
========================= */
function deleteData(index, btn) {
    if (confirm("Are you sure you want to delete?")) {
        let row = btn.parentElement.parentElement;

        // Fade-out animation
        row.style.transition = "0.3s";
        row.style.opacity = "0";

        setTimeout(() => {
            users.splice(index, 1);
            localStorage.setItem("users", JSON.stringify(users));
            displayData();
        }, 300);
    }
}

/* =========================
   CLEAR FORM
========================= */
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("age").value = "";
    document.getElementById("mobile").value = "";
}
