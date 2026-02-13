import { useState, useEffect } from "react";
import EmployeeGrid from "./components/EmployeeGrid/EmployeeGrid";
import SearchBar from "./components/SearchBar/SearchBar";
import EmployeeForm from "./components/EmployeeForm/EmployeeForm";
import { initialEmployees } from "./data/initialEmployees";
import { saveToLocalStorage, loadFromLocalStorage } from "./utils/localStorage";
import styles from "./App.module.css";

export default function App() {
  const [employees, setEmployees] = useState(() => {
    return loadFromLocalStorage() || initialEmployees;
  });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    saveToLocalStorage(employees);
  }, [employees]);

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleAddEmployee = (formData) => {
    const newEmployee = {
      ...formData,
      id: Date.now(),
      photo:
        formData.photo ||
        `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
    };

    setEmployees([...employees, newEmployee]);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerText}>
            <h1 className={styles.title}>Team Directory</h1>
            <p className={styles.subtitle}>
              {employees.length} {employees.length === 1 ? "member" : "members"}{" "}
              in the team
            </p>
          </div>
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>
      </header>

      <EmployeeForm onAddEmployee={handleAddEmployee} />

      <EmployeeGrid
        employees={filteredEmployees}
        onDelete={handleDeleteEmployee}
      />
    </div>
  );
}
