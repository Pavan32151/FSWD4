import React, { useState } from "react";

function EmployeeList({ employees, deleteEmployee, updateEmployee }) {
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDept, setEditDept] = useState("");
  const [editSalary, setEditSalary] = useState("");

  const startEdit = (emp) => {
    setEditId(emp.id);
    setEditName(emp.name);
    setEditDept(emp.department);
    setEditSalary(emp.salary);
  };

  const saveEdit = () => {
    updateEmployee({
      id: editId,
      name: editName,
      department: editDept,
      salary: editSalary
    });
    setEditId(null);
  };

  return (
    <ul>
      {employees.map(emp => (
        <li key={emp.id}>
          {editId === emp.id ? (
            <>
              <input value={editName} onChange={e => setEditName(e.target.value)} />
              <input value={editDept} onChange={e => setEditDept(e.target.value)} />
              <input value={editSalary} onChange={e => setEditSalary(e.target.value)} />
              <button onClick={saveEdit}>Save</button>
            </>
          ) : (
            <>
              {emp.name} - {emp.department} - ₹{emp.salary}
              <button onClick={() => startEdit(emp)}>Edit</button>
              <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default EmployeeList;
