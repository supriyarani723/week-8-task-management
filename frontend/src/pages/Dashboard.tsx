import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import type { Task } from "../types/task";

function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const createTask = async () => {
    try {
      await api.post("/tasks", {
        title,
        description,
        priority: "HIGH",
      });

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };
  const logout = () => {
  navigate("/");
};
const updateStatus = async (
  id: number,
  status: string
) => {
  try {
    await api.put(
      `/tasks/${id}/status?status=${status}`
    );

    fetchTasks();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div>
        
      <h2>Create Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createTask}>
        Add Task
      </button>

      <hr />

      <button onClick={logout}>
  Logout
</button>

<br />
<br />
      <h1>Task Dashboard</h1>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <select
  value={task.status}
  onChange={(e) =>
    updateStatus(task.id, e.target.value)
  }
>
  <option value="TODO">TODO</option>
  <option value="IN_PROGRESS">
    IN_PROGRESS
  </option>
  <option value="COMPLETED">
    COMPLETED
  </option>
</select>
          <p>Priority: {task.priority}</p>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Dashboard;