import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [navigate, token]);

  const config = {
    headers: {
      Authorization: token
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks", config);
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const createTask = async () => {
    if (!title) return;

    try {
      await API.post("/tasks", { title }, config);
      setTitle("");
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, config);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const logout = async () => {
    try {
      await API.post("/auth/logout", {}, config);
    } catch (error) {
      console.error(error);
    }
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const loadTasks = async () => {
      await fetchTasks();
    };

    loadTasks();
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h2>Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <div style={{ marginTop: "20px" }}>
        <input
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={createTask} style={{ marginLeft: "10px" }}>
          Add Task
        </button>
      </div>

      <ul style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <li key={task._id} style={{ marginBottom: "10px" }}>
            {task.title}

            <button
              onClick={() => deleteTask(task._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Dashboard;