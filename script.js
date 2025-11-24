// Load students on page load
document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("studentForm").addEventListener("submit", addStudent);
    loadStudents();
});

// ADD STUDENT
function addStudent(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let id = document.getElementById("studentId").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("contact").value.trim();

    // VALIDATION
    if(!/^[A-Za-z ]+$/.test(name)){
        alert("Name should contain only letters");
        return;
    }
    if(id === "" || isNaN(id)){
        alert("Student ID must be a number");
        return;
    }
    if(!email.includes("@")){
        alert("Invalid Email");
        return;
    }
    if(contact.length < 10){
        alert("Contact must be at least 10 digits");
        return;
    }

    let student = {name, id, email, contact};

    let students = JSON.parse(localStorage.getItem("students")) || [];
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Added Successfully!");

    document.getElementById("studentForm").reset();
    loadStudents();
}

// LOAD STUDENTS INTO TABLE
function loadStudents(){
    let tableBody = document.getElementById("tableBody");
    let students = JSON.parse(localStorage.getItem("students")) || [];

    tableBody.innerHTML = "";

    students.forEach((student, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>${student.email}</td>
                <td>${student.contact}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    // Dynamic scrollbar
    document.getElementById("scrollContainer").style.overflowY =
        students.length > 5 ? "scroll" : "auto";
}

// EDIT STUDENT
function editStudent(index){
    let students = JSON.parse(localStorage.getItem("students"));

    let student = students[index];

    let newName = prompt("Edit Name:", student.name);
    let newEmail = prompt("Edit Email:", student.email);
    let newContact = prompt("Edit Contact:", student.contact);

    student.name = newName;
    student.email = newEmail;
    student.contact = newContact;

    localStorage.setItem("students", JSON.stringify(students));

    loadStudents();
}

// DELETE STUDENT
function deleteStudent(index){
    let students = JSON.parse(localStorage.getItem("students"));
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));

    loadStudents();
}