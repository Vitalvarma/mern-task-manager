import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };

  const loginUser = async(e)=>{
    e.preventDefault();

    try{

      const res = await API.post("/auth/login",form);

      localStorage.setItem("token",res.data.token);

      navigate("/dashboard");

    }catch(err){
        console.error(err);
      alert("Invalid credentials");
    }
  };

  return(

    <div>

      <h2>Login</h2>

      <form onSubmit={loginUser}>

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

        <button type="submit">Login</button>

      </form>

      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>

    </div>

  );
}

export default Login;