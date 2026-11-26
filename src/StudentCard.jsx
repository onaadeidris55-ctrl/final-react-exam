function StudentCard({ name, course, level }) {
  return (
    <article className="student-card">
      <div className="student-card__accent" aria-hidden="true" />
      <div className="student-card__content">
        <div className="student-card__avatar" aria-hidden="true">
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>
        <div className="student-card__identity">
          <p className="student-card__eyebrow">STUDENT PROFILE</p>
          <h2>{name}</h2>
        </div>
        <dl className="student-card__details">
          <div>
            <dt>Course</dt>
            <dd>{course}</dd>
          </div>
          <div>
            <dt>Level</dt>
            <dd>{level}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export default StudentCard;  