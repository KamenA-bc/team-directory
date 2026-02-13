import styles from "./EmployeeCard.module.css";

export default function EmployeeCard({ employee, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={employee.photo}
          alt={employee.name}
          className={styles.photo}
          onError={(e) => {
            e.target.src = "https://i.pravatar.cc/150?img=0";
          }}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{employee.name}</h3>
        <p className={styles.role}>{employee.role}</p>
        <a href={`mailto:${employee.email}`} className={styles.email}>
          {employee.email}
        </a>
      </div>
      <button
        onClick={() => onDelete(employee.id)}
        className={styles.deleteBtn}
        aria-label={`Delete ${employee.name}`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M2 4h12M5.5 4V3a1 1 0 011-1h3a1 1 0 011 1v1m2 0v9a2 2 0 01-2 2h-5a2 2 0 01-2-2V4h9z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        Delete
      </button>
    </div>
  );
}
