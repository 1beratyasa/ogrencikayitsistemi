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

  console.log("Öğrenci Adı:", studentName);
  console.log("Öğrenci Numarası:", studentNumber);
  console.log("Bölüm:", department);
});