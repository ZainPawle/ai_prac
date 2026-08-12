import './StudentCard.css';

function StudentCard({ name, id, grade, email }) {
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p><strong>ID:</strong> {id}</p>
      <p><strong>Grade:</strong> {grade}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
}

export default StudentCard;
