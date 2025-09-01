import React, { useState } from "react";
//import './RegisterForm.css';
import axios from 'axios';

const RegisterForm = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const [message,setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    try{
        await axios.post('http://localhost:8000/api/register/',form);
        setMessage('Registration Successful')
    }
    catch(error){
        setMessage('Registration Failed',+(error.response?.data?.username || error.message))
    }
  };

  return (
    <div className="container">
      <div><h2>Register</h2></div>
      <form onSubmit={handleSubmit}>
        <div id="message" style={{ fontWeight: "bold", fontSize: "x-large" }}></div>

        <div className="form-group">
          <label htmlFor="username">User Name</label>
          <input type="text" id="username" name="username" required value={form.username} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required value={form.email} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required value={form.password} onChange={handleChange} />
        </div>

        <button type="submit" id="register" className="submit-btn">Register</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
};

export default RegisterForm;
