// src/App.jsx
import React, { Component } from 'react';
import StudentList from './components/StudentList';
import AddStudentForm from './components/AddStudentForm';
import './styles.css';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [],
      filter: 'all', // 'all' | 'passed' | 'failed'
      sort: 'none',  // 'none' | 'asc' | 'desc'
      logs: []
    };
    this._isMounted = false;
  }

  componentDidMount() {
    this._isMounted = true;
    console.log('[App] componentDidMount: loading sample data');
    const sample = [
      { id: 1, name: 'Aditi', grade: 92, passed: true },
      { id: 2, name: 'Ravi', grade: 67, passed: true },
      { id: 3, name: 'Neha', grade: 48, passed: false },
    ];
    this.setState({ students: sample }, () => {
      this._log('Loaded initial sample data');
    });
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.students !== this.state.students) {
      console.log('[App] componentDidUpdate: students changed');
      this._log(`Students updated (count: ${this.state.students.length})`);
    }
    if (prevState.filter !== this.state.filter) {
      this._log(`Filter changed to: ${this.state.filter}`);
    }
    if (prevState.sort !== this.state.sort) {
      this._log(`Sort changed to: ${this.state.sort}`);
    }
  }

  componentWillUnmount() {
    console.log('[App] componentWillUnmount: cleanup');
    this._isMounted = false;
  }

  _log = (message) => {
    this.setState((prev) => ({ logs: [...prev.logs, `${new Date().toLocaleTimeString()} - ${message}`] }));
  };

  addStudent = (student) => {
    this.setState((prev) => ({
      students: [
        ...prev.students,
        { ...student, id: Date.now(), passed: student.grade >= 50 }
      ]
    }), () => this._log(`Added student: ${student.name}`));
  };

  removeStudent = (id) => {
    this.setState((prev) => ({
      students: prev.students.filter(s => s.id !== id)
    }), () => this._log(`Removed student with id ${id}`));
  };

  togglePassStatus = (id) => {
    this.setState((prev) => ({
      students: prev.students.map(s => s.id === id ? { ...s, passed: !s.passed } : s)
    }), () => this._log(`Toggled pass status for id ${id}`));
  };

  updateGrade = (id, gradeInput) => {
    const parsed = Number(gradeInput);
    if (Number.isNaN(parsed)) {
      alert('Grade must be a number');
      return;
    }
    if (parsed < 0 || parsed > 100) {
      alert('Grade must be between 0 and 100');
      return;
    }
    this.setState((prev) => ({
      students: prev.students.map(s =>
        s.id === id ? { ...s, grade: parsed, passed: parsed >= 50 } : s
      )
    }), () => this._log(`Updated grade for id ${id} to ${parsed}`));
  };

  setFilter = (filter) => this.setState({ filter });
  setSort = (sort) => this.setState({ sort });

  getVisibleStudents() {
    const { students, filter, sort } = this.state;
    let list = [...students];

    // filter
    if (filter === 'passed') list = list.filter(s => s.passed);
    if (filter === 'failed') list = list.filter(s => !s.passed);

    // sort
    if (sort === 'asc') list.sort((a, b) => a.grade - b.grade);
    if (sort === 'desc') list.sort((a, b) => b.grade - a.grade);

    return list;
  }

  render() {
    const { filter, sort, logs } = this.state;
    const visible = this.getVisibleStudents();

    return (
      <div className="container">
        <h1>Grade Tracker</h1>

        <section className="controls">
          <div className="control-group">
            <label>Filter:</label>
            <select value={filter} onChange={(e) => this.setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="passed">Passed</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div className="control-group">
            <label>Sort by grade:</label>
            <select value={sort} onChange={(e) => this.setSort(e.target.value)}>
              <option value="none">None</option>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </section>

        <section className="grid">
          <div className="left">
            <AddStudentForm onAdd={this.addStudent} />
            <StudentList
              students={visible}
              onRemove={this.removeStudent}
              onTogglePass={this.togglePassStatus}
              onUpdateGrade={this.updateGrade}
            />
          </div>

          <div className="right">
            <h3>Lifecycle logs</h3>
            <ul className="logs">
              {logs.map((l, idx) => <li key={idx}>{l}</li>)}
            </ul>
          </div>
        </section>
      </div>
    );
  }
}