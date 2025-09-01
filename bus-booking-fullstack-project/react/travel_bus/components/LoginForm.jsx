import React, { useState } from "react";
import axios from 'axios';

const LoginForm = ({onLogin}) => {
    const [form, setForm] = useState({
        username: "",
        password: "",
      });
    const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    };
    const [message,setMessage] = useState('')

    const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    try{
        
        const response = await axios.post('http://localhost:8000/api/login/',form);
        setMessage('Login Successful')
        if (onLogin){
            onLogin(response.data.token,response.data.user_id)
        }
    }
    catch(error){
        setMessage('Login Failed')
    }
  };
  return (
    <div className="container">
      <div><h2>Login</h2></div>
      <form onSubmit={handleSubmit}>
        <div id="message" style={{ fontWeight: "bold", fontSize: "x-large" }}></div>

        <div className="form-group">
          <label htmlFor="username">User Name</label>
          <input type="text" id="username" name="username" required value={form.username} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required value={form.password} onChange={handleChange} />
        </div>

        <button type="submit" id="register" className="submit-btn">Login</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  )
}

export default LoginForm
