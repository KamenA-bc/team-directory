import { useState, useEffect } from "react";
import EmployeeGrid from "./components/EmployeeGrid/EmployeeGrid";
import SearchBar from "./components/SearchBar/SearchBar";
import EmployeeForm from "./components/EmployeeForm/EmployeeForm";
import styles from "./App.module.css";

const API_URL = "http://localhost:3000/employees";

export default function App() {
  // State management
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch employees on mount
  useEffect(() => {
    fetchEmployees();
  }, []); // Empty array = run once on mount

  // GET request - Fetch all employees
  const fetchEmployees = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
      console.error("Failed to fetch employees:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter employees based on search
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // POST request - Add new employee
  const handleAddEmployee = async (formData) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          photo:
            formData.photo ||
            `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to add employee: ${response.status}`);
      }

      const newEmployee = await response.json();

      // Update local state with server response (includes server-generated ID)
      setEmployees([...employees, newEmployee]);
    } catch (err) {
      alert(`Error adding employee: ${err.message}`);
      console.error("Failed to add employee:", err);
    }
  };

  // DELETE request - Remove employee
  const handleDeleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Failed to delete employee: ${response.status}`);
      }

      // Only update UI if server deletion succeeded
      setEmployees(employees.filter((emp) => emp.id !== id));
    } catch (err) {
      alert(`Error deleting employee: ${err.message}`);
      console.error("Failed to delete employee:", err);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Team Directory</h1>
          </div>
        </header>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading employees...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Team Directory</h1>
          </div>
        </header>
        <div className={styles.error}>
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <line
              x1="12"
              y1="8"
              x2="12"
              y2="12"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="12"
              y1="16"
              x2="12.01"
              y2="16"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h2>Server Error</h2>
          <p>{error}</p>
          <button onClick={fetchEmployees} className={styles.retryBtn}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Success state - render the app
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
