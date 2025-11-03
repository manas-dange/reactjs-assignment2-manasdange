import React, { useState } from 'react';

function Student() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    setStudents([...students, { name, age, course }]);
    setName('');
    setAge('');
    setCourse('');
  };

  return (
    <div>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Age"
          value={age}
          onChange={e => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={e => setCourse(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {students.map((student, idx) => (
          <li key={idx}>
            {student.name} | {student.age} | {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Student;