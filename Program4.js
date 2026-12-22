
import React, { Component } from 'react';
import './App.css';
function StudentTable({ students, deleteStudent }) {
  return (
    <table border="1">
      <tr>
        <th>Sl No</th>
        <th>Name</th>
        <th>USN</th>
        <th>Marks</th>
        <th>Action</th>
      </tr>
      {students.map(s => (
        <tr key={s.sno}>
          <td>{s.sno}</td>
          <td>{s.name}</td>
          <td>{s.usn}</td>
          <td>{s.marks}</td>
          <td>
            <button onClick={() => deleteStudent(s.sno)}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </table>
  );
}
class App extends Component {
  state = {
    students: [
      { sno: 1, name: 'Stud1', usn: 'RVC1', marks: 150 },
      { sno: 2, name: 'Stud2', usn: 'RVC2', marks: 145 }
    ],
    name: '',
    usn: '',
    marks: ''
  };

  addStudent = e => {
    e.preventDefault();
    const { students, name, usn, marks } = this.state;

    this.setState({
      students: [...students, {
        sno: Date.now(), name, usn, marks
      }],
      name: '', usn: '', marks: ''
    });
  };

  deleteStudent = id => {
    this.setState({
      students: this.state.students.filter(s => s.sno !== id)
    });
  };

  render() {
    return (
      <div>
        <h2>Student Registration Portal</h2>

        <form onSubmit={this.addStudent}>
          <input placeholder="Name" value={this.state.name}
            onChange={e => this.setState({ name: e.target.value })} required />

          <input placeholder="USN" value={this.state.usn}
            onChange={e => this.setState({ usn: e.target.value })} required />

          <input type="number" placeholder="Marks" value={this.state.marks}
            onChange={e => this.setState({ marks: e.target.value })} required />

          <button type="submit">Add Student</button>
        </form>

        <StudentTable
          students={this.state.students}
          deleteStudent={this.deleteStudent}
        />
      </div>
    );
  }
}

export default App;
