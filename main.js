let students = [];

const studentForm = document.querySelector("#studentForm");
const studentNameInput = document.querySelector("#studentName");
const studentNumberInput = document.querySelector("#studentNumber");
const departmentInput = document.querySelector("#department");
const studentTableBody = document.querySelector("#studentTableBody");

console.log("Öğrenci kayıt sistemi hazır.");

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentName = studentNameInput.value;
  const studentNumber = studentNumberInput.value;
  const department = departmentInput.value;

  const student = {
    name: studentName,
    number: studentNumber,
    department: department,
  };

  students.push(student);

  console.log(students);
});