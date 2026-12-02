import { useState } from "react";

function StudentProfile({ student }) {
  const { avatar, fullName, studentId, className, subject, hobbies } = student;

  const [isOnline, setIsOnline] = useState(student.isOnline);

  return (
    <section className="student-card">
      <div className="student-card__band" />

      <img
        className="student-card__avatar"
        src={avatar}
        alt={`Avatar of ${fullName}`}
      />

      <h1 className="student-card__name">{fullName.trim()}</h1>

      <p className={`status-pill ${isOnline ? "is-online" : "is-offline"}`}>
        {isOnline ? "Online" : "Offline"}
      </p>

      <div>
        <button className="status-btn" onClick={() => setIsOnline(!isOnline)}>
          {isOnline ? "Set Offline" : "Set Online"}
        </button>
      </div>

      <dl className="student-card__info">
        <div>
          <dt>Student ID</dt>
          <dd>{studentId}</dd>
        </div>
        <div>
          <dt>Class</dt>
          <dd>{className}</dd>
        </div>
        <div>
          <dt>Subjects</dt>
          <dd>
            <ul className="chip-list">
              <li className="chip chip--subject">{subject}</li>
            </ul>
          </dd>
        </div>
        <div>
          <dt>Hobbies</dt>
          <dd>
            <ul className="chip-list">
              {hobbies.map((hobby) => (
                <li key={hobby} className="chip">
                  {hobby}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default StudentProfile;