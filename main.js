let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.querySelector("#studentForm");
const studentNameInput = document.querySelector("#studentName");
const studentNumberInput = document.querySelector("#studentNumber");
const departmentInput = document.querySelector("#department");
const studentTableBody = document.querySelector("#studentTableBody");
const formMessage = document.querySelector("#formMessage");

console.log("Öğrenci kayıt sistemi hazır.");

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function renderStudents() {
  studentTableBody.innerHTML = "";

  students.forEach(function (student, index) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.number}</td>
      <td>${student.department}</td>
      <td>
        <button type="button" class="delete-button" data-index="${index}">
          Sil
        </button>
      </td>
    `;

    studentTableBody.appendChild(row);
  });
}

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentName = studentNameInput.value.trim();
const studentNumber = studentNumberInput.value.trim();
const department = departmentInput.value.trim();

if (!studentName || !studentNumber || !department) {
  formMessage.textContent = "Lütfen tüm alanları doldurunuz.";
  return;
}

formMessage.textContent = "";
  const student = {
    name: studentName,
    number: studentNumber,
    department: department,
  };

  students.push(student);

  saveStudents();
  renderStudents();

  studentForm.reset();
});
studentTableBody.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-button")) {
    const studentIndex = event.target.dataset.index;

    students.splice(studentIndex, 1);

    saveStudents();
    renderStudents();
  }
});

renderStudents();