// src/components/StudentList.jsx
import React, { Component } from 'react';
import StudentItem from './StudentItem';

export default class StudentList extends Component {
  render() {
    const { students, onRemove, onTogglePass, onUpdateGrade } = this.props;

    if (students.length === 0) {
      return <p>No students to display.</p>;
    }

    return (
      <div>
        <h2>Students</h2>
        <ul className="student-list">
          {students.map(student => (
            <StudentItem
              key={student.id}
              student={student}
              onRemove={onRemove}
              onTogglePass={onTogglePass}
              onUpdateGrade={onUpdateGrade}
            />
          ))}
        </ul>
      </div>
    );
  }
}