import React, { useState } from "react";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";

function App() {
  const [employees, setEmployees] = useState([]);

  const addEmployee = (emp) => {
    setEmployees([...employees, emp]);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const updateEmployee = (updatedEmp) => {
    setEmployees(
      employees.map(emp =>
        emp.id === updatedEmp.id ? updatedEmp : emp
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management System</h2>
      <EmployeeForm addEmployee={addEmployee} />
      <EmployeeList
        employees={employees}
        deleteEmployee={deleteEmployee}
        updateEmployee={updateEmployee}
      />
    </div>
  );
}

export default App;
