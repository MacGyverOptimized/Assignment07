// CREATE AN ARRAY OF EMPLOYEES
let employees = [
  [12345678, "Zak Smith", 1234, "zak@example.com", "Engineering"],
  [23456789, "Jessica Jones", 2345, "jessica@example.com", "Marketing"],
  [34567890, "Mark Brown", 3456, "mark@example.com", "Sales"],
  [45678901, "Fred Wilson", 4567, "fred@example.com", "Administrative"],
  [56789012, "Sally Green", 5678, "sally@example.com", "QA"],
];

// CHECK TO SEE IF STORAGE OBJECT EXISTS WHEN THE PAGE LOADS
if (localStorage.getItem("employees")) {
  // IF DOES, RETURN STORAGE OBJECT INTO ARRAY INSTEAD OF POPULATED ARRAY
  employees = JSON.parse(localStorage.getItem("employees"));
}

// GET DOM ELEMENTS
const form = document.getElementById("addForm");
const empTable = document.getElementById("empTable");
const empCount = document.getElementById("empCount");
const tbody = empTable.querySelector("tbody");

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
document.addEventListener("DOMContentLoaded", buildGrid);

// ADD EMPLOYEE
form.addEventListener("submit", (e) => {
  // PREVENT FORM SUBMISSION
  e.preventDefault();
  // GET THE VALUES FROM THE TEXT BOXES
  let id = document.getElementById("id").value;
  let name = document.getElementById("name").value;
  let ext = document.getElementById("extension").value;
  let email = document.getElementById("email").value;
  let dept = document.getElementById("department").value;
  // ADD THE NEW EMPLOYEE TO A NEW ARRAY OBJECT
  let newEmployee = [parseInt(id), name, parseInt(ext), email, dept];
  // PUSH THE NEW ARRAY TO THE *EXISTING* EMPLOYEES ARRAY
  employees.push(newEmployee);
  // BUILD THE GRID
  buildGrid();
  // RESET THE FORM
  form.reset();
  // SET FOCUS BACK TO THE ID TEXT BOX
  document.getElementById("id").focus();
});

// DELETE EMPLOYEE
empTable.addEventListener("click", (e) => {
  // CONFIRM THE DELETE
  if (e.target.classList.contains("delete")) {
    if (confirm("Are you sure you want to delete this employee?")) {
      // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
      let row = e.target.parentElement.parentElement;
      let index = row.rowIndex - 1; // subtract header row
      // REMOVE EMPLOYEE FROM ARRAY
      employees.splice(index, 1);
      // BUILD THE GRID
      buildGrid();
    }
  }
});

// BUILD THE EMPLOYEES GRID
function buildGrid() {
  // REMOVE THE EXISTING SET OF ROWS BY REMOVING THE ENTIRE TBODY SECTION
  tbody.innerHTML = "";
  // REBUILD THE TBODY FROM SCRATCH
  for (let emp of employees) {
    let row = document.createElement("tr");
    // LOOP THROUGH THE ARRAY OF EMPLOYEES
    // REBUILDING THE ROW STRUCTURE
    row.innerHTML = `
            <td>${emp[0]}</td>
            <td>${emp[1]}</td>
            <td>${emp[2]}</td>
            <td>${emp[3]}</td>
            <td>${emp[4]}</td>
            <td><button class="btn btn-danger btn-sm delete">X</button></td>
        `;
    // BIND THE TBODY TO THE EMPLOYEE TABLE
    tbody.appendChild(row);
  }
  // UPDATE EMPLOYEE COUNT
  empCount.textContent = `(${employees.length})`;
  // STORE THE ARRAY IN STORAGE
  localStorage.setItem("employees", JSON.stringify(employees));
}
