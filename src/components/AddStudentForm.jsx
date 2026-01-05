// src/components/AddStudentForm.jsx
import React, { Component } from 'react';

export default class AddStudentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      grade: ''
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  validate() {
    const { name, grade } = this.state;
    const parsed = Number(grade);
    if (!name.trim()) {
      alert('Name is required');
      return false;
    }
    if (Number.isNaN(parsed)) {
      alert('Grade must be a number');
      return false;
    }
    if (parsed < 0 || parsed > 100) {
      alert('Grade must be between 0 and 100');
      return false;
    }
    return true;
  }

  handleSubmit = (e) => {
    e.preventDefault();
    if (!this.validate()) return;

    const { name, grade } = this.state;
    this.props.onAdd({
      name: name.trim(),
      grade: Number(grade)
    });

    // Clear form fields
    this.setState({ name: '', grade: '' });
  };

  render() {
    const { name, grade } = this.state;

    return (
      <div className="form-card">
        <h2>Add Student</h2>
        <form onSubmit={this.handleSubmit} className="add-form">
          <div className="field">
            <label>Name</label>
            <input
              name="name"
              type="text"
              value={name}
              onChange={this.handleChange}
              placeholder="Enter student name"
            />
          </div>
          <div className="field">
            <label>Grade</label>
            <input
              name="grade"
              type="number"
              min="0"
              max="100"
              value={grade}
              onChange={this.handleChange}
              placeholder="0 - 100"
            />
          </div>
          <button type="submit">Add</button>
        </form>
      </div>
    );
  }
}