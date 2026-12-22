
import React, { Component } from 'react';
class App extends Component {
  state = { name: '', email: '', password: '' };

  handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, password } = this.state;

    if (!/^[A-Za-z ]{3,}$/.test(name))
      return alert('Enter valid name (minimum 3 letters)');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return alert('Invalid email');

    if (!/^.{8,}$/.test(password))
      return alert('Password must contain 8 characters');

    alert('Registration Successful!');
  };

  render() {
    return (
      <div className="box">
        <h2>Registration Form</h2>

        <form onSubmit={this.handleSubmit}>
          <input placeholder="Name" required
            onChange={e => this.setState({name: e.target.value})} />

          <input placeholder="Email" required
            onChange={e => this.setState({email: e.target.value})} />

          <input type="password" placeholder="Password" required
            onChange={e => this.setState({password: e.target.value})} />

          <button>Register</button>
        </form>
      </div>
    );
  }
}

export default App;
