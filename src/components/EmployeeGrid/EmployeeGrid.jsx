import EmployeeCard from "../EmployeeCard/EmployeeCard";
import styles from "./EmployeeGrid.module.css";

export default function EmployeeGrid({ employees, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className={styles.empty}>
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7" r="4" strokeWidth="2" />
        </svg>
        <h3>No employees found</h3>
        <p>Try adjusting your search or add a new employee</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {employees.map((employee, index) => (
        <div key={employee.id} style={{ animationDelay: `${index * 0.05}s` }}>
          <EmployeeCard employee={employee} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
}
