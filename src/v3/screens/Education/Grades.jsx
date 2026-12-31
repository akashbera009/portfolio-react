// The grade of each semester as a bar. The semesters with a job are lit.
const SHORTEST = 18; // height of the lowest grade, in % of the highest

function Grades({ grades, job }) {
  const low = Math.min(...grades);
  const high = Math.max(...grades);
  const heightOf = (grade) => SHORTEST + ((grade - low) / (high - low)) * (100 - SHORTEST);

  return (
    <div className="grades" style={{ '--semesters': grades.length }}>
      <ol>
        {grades.map((grade, i) => (
          <li
            key={i}
            className={i + 1 >= job.fromSemester ? 'is-job' : ''}
            style={{ '--height': heightOf(grade) / 100, '--at': i }}
          >
            {grade.toFixed(2)}
            <i />
          </li>
        ))}
      </ol>
      <p>Grade in each of {grades.length} semesters, out of 10</p>
      <p className="grades-job" style={{ '--from': job.fromSemester }}>
        <span className="visually-hidden">From semester {job.fromSemester}: </span>
        {job.text}
      </p>
    </div>
  );
}

export default Grades;
