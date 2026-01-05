// src/components/StudentItem.jsx
import React, { Component } from 'react';

export default class StudentItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      editGrade: String(props.student.grade)
    };
  }

  componentDidUpdate(prevProps) {
    // If the student grade changed externally, sync local editGrade
    if (prevProps.student.grade !== this.props.student.grade) {
      this.setState({ editGrade: String(this.props.student.grade) });
    }
  }

  handleGradeChange = (e) => {
    this.setState({ editGrade: e.target.value });
  };

  handleGradeSubmit = (e) => {
    e.preventDefault();
    const { student, onUpdateGrade } = this.props;
    onUpdateGrade(student.id, this.state.editGrade);
  };

  render() {
    const { student, onRemove, onTogglePass } = this.props;
    const statusText = student.passed ? 'Passed' : 'Failed';
    const rowClass = student.passed ? 'passed' : 'failed';

    return (
      <li className={`student-item ${rowClass}`}>
        <div className="student-main">
          <div className="student-info">
            <span className="student-name">{student.name}</span>
            <span className="student-grade">Grade: {student.grade}</span>
            <span className="student-status">Status: {statusText}</span>
          </div>
          <div className="student-actions">
            <button onClick={() => onTogglePass(student.id)}>
              Toggle Pass/Fail
            </button>
            <button className="danger" onClick={() => onRemove(student.id)}>
              Remove
            </button>
          </div>
        </div>

        <form className="grade-form" onSubmit={this.handleGradeSubmit}>
          <input
            type="number"
            min="0"
            max="100"
            value={this.state.editGrade}
            onChange={this.handleGradeChange}
            placeholder="Update grade"
          />
          <button type="submit">Update Grade</button>
        </form>
      </li>
    );
  }
}