import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async(e)=>{
    e.preventDefault();

    try{

      await API.post("/auth/register",form);

      alert("User registered successfully");

      navigate("/");

    }catch(err){
      alert(err.response?.data?.message || "Error");
    }
  };

  return(
    <div>

      <h2>Register</h2>

      <form onSubmit={registerUser}>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button type="submit">Register</button>

      </form>

      <p>
        Already have an account? <Link to="/">Login here</Link>
      </p>

    </div>
  );
}

export default Register;