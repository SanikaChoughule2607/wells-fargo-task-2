let editingRollNo = null;

document.getElementById("addBtn")
.addEventListener("click", async () => {

    const rollNo = document.getElementById("rollNo").value;
    const name = document.getElementById("name").value;
    const branch = document.getElementById("branch").value;
    const marks = document.getElementById("marks").value;

    let response;

    if (!rollNo || !name || !branch || !marks) {
    alert("Please fill all fields!");
    return;
  }

  if (marks < 0 || marks > 100) {
    alert("Marks must be between 0 and 100");
    return;
  }
    // ADD STUDENT
    if (editingRollNo === null) {

        response = await fetch("/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                rollNo,
                name,
                branch,
                marks
            })
        });

    }

    // UPDATE STUDENT
    else {

        response = await fetch(
            `/students/${editingRollNo}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    rollNo,
                    name,
                    branch,
                    marks
                })
            }
        );

        editingRollNo = null;

        document.getElementById("addBtn").innerText =
            "Add Student";
    }

    const result = await response.json();

    console.log("POST Result:", result);

    console.log(result);

    await loadStudents();

    // Clear form
    document.getElementById("rollNo").value = "";
    document.getElementById("name").value = "";
    document.getElementById("branch").value = "";
    document.getElementById("marks").value = "";

    document.getElementById("message").innerText =
    result.message;
});



async function loadStudents() {

    console.log("loadStudents called");

    const response = await fetch("/students");

    const students = await response.json();

    console.log("Students:", students);

    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    students.forEach(student => {
        const row = `
<tr>
    <td>${student.rollNo}</td>
    <td>${student.name}</td>
    <td>${student.branch}</td>
    <td>${student.marks}</td>
    <td>

        <button onclick="editStudent(${student.rollNo})">
            Edit
        </button>

        <button onclick="deleteStudent(${student.rollNo})">
            Delete
        </button>

    </td>
</tr>
`;

             tableBody.innerHTML +=row;
    });
}

loadStudents();

async function deleteStudent(rollNo) {

    const confirmDelete =
        confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    const response =
        await fetch(
            `/students/${rollNo}`,
            {
                method: "DELETE"
            }
        );

    const result =
        await response.json();

    console.log(result);

    await loadStudents();
    document.getElementById("message").innerText =
    "Student Deleted Successfully";
}
async function editStudent(rollNo) {

    editingRollNo = rollNo;

    const response = await fetch("/students");

    const students = await response.json();

    const student =
        students.find(
            s => s.rollNo == rollNo
        );

    document.getElementById("rollNo").value =
        student.rollNo;

    document.getElementById("name").value =
        student.name;

    document.getElementById("branch").value =
        student.branch;

    document.getElementById("marks").value =
        student.marks;

    document.getElementById("addBtn").innerText =
        "Update Student";
}

document.getElementById("searchBtn")
.addEventListener("click", async () => {

    const rollNo =
        document.getElementById("searchRollNo").value;

    const response =
        await fetch(
            `/students/search/${rollNo}`
        );

    const student =
        await response.json();

    const tableBody =
        document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    if (student) {

        tableBody.innerHTML = `
            <tr>
                <td>${student.rollNo}</td>
                <td>${student.name}</td>
                <td>${student.branch}</td>
                <td>${student.marks}</td>
                <td>-</td>
            </tr>
        `;
    }
    else {
    tableBody.innerHTML = `
        <tr>
            <td colspan="5">
                Student Not Found
            </td>
        </tr>
    `;
}
});