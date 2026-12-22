resume.js
import React from 'react';
class Education extends React.Component {
  render() {
    return (
      <div>
        <h3>Education</h3>
        <p>BCA - ABC College</p>
        <p>PUC - XYZ College</p>
      </div>
    );
  }
}
function Person() {
  return (
    <div>
      <h3>Personal Details</h3>
      <p>Name: Kavya</p>
      <p>Address: Bengaluru</p>
      <p>Phone: 1234567890</p>
      <p>Email: kavya@gmail.com</p>
    </div>
  );
}
export default function Resume() {
  return (
    <div>
      <h1>My Resume</h1>
      <Person />
      <Education />
      <h3>Skills</h3>
      <p>HTML, CSS, JavaScript, React</p>
    </div>
  );
}

app.js
import React from 'react';
import Resume from './ResumeCreate/Resume';
import './App.css';

function App() {
  return <Resume />;
}

export default App;

app.css

body {
  font-family: Arial;
  background: #eee;
}

div {
  margin: 10px;
}

#root {
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
}

h1, h3 {
  color: darkblue;
  text-align: center;
}

p {
  padding: 5px;
}
 npm start
