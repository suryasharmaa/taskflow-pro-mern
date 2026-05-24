import { useEffect, useState } from "react";
import API from "../api/axios";

function Dashboard() {

  // ==========================
  // STATES
  // ==========================
  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
  });

  // ==========================
  // LOGOUT
  // ==========================
  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";

  };

  // ==========================
  // GET TASKS
  // ==========================
  const getTasks = async () => {

    try {

      const res = await API.get(
        `/tasks?search=${search}`
      );

      setTasks(res.data.data);

    } catch (error) {

      console.log(error);

    }
  };

  // ==========================
  // CREATE TASK
  // ==========================
  const createTask = async (e) => {

    e.preventDefault();

    try {

      await API.post("/tasks", formData);

      alert("Task Created Successfully");

      setFormData({
        title: "",
        description: "",
        priority: "medium",
      });

      getTasks();

    } catch (error) {

      console.log(error);

      alert("Failed to create task");

    }
  };

  // ==========================
  // DELETE TASK
  // ==========================
  const deleteTask = async (id) => {

    try {

      await API.delete(`/tasks/${id}`);

      alert("Task Deleted");

      getTasks();

    } catch (error) {

      console.log(error);

    }
  };

  // ==========================
  // UPDATE TASK STATUS
  // ==========================
  const updateStatus = async (id) => {

    try {

      await API.put(`/tasks/${id}`, {
        status: "completed",
      });

      alert("Task Completed");

      getTasks();

    } catch (error) {

      console.log(error);

    }
  };

  // ==========================
  // LOAD TASKS
  // ==========================
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/";
    }

    getTasks();

  }, [search]);

  return (

    <div
      style={{
        padding: "40px",
        maxWidth: "700px",
        margin: "auto",
      }}
    >

      {/* HEADER */}

      <h1
        style={{
          marginBottom: "20px",
          color: "white",
        }}
      >
        TaskFlow Dashboard
      </h1>

      {/* LOGOUT */}

      <button
        onClick={logout}
        style={{
          marginBottom: "20px",
          padding: "10px 18px",
          cursor: "pointer",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Logout
      </button>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search Tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "none",
        }}
      />

      {/* CREATE TASK */}

      <form onSubmit={createTask}>

        <input
          type="text"
          placeholder="Task Title"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title: e.target.value,
            })
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <textarea
          placeholder="Task Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "none",
            minHeight: "100px",
          }}
        />

        <select
          value={formData.priority}
          onChange={(e) =>
            setFormData({
              ...formData,
              priority: e.target.value,
            })
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "none",
          }}
        >
          <option value="low">Low</option>

          <option value="medium">Medium</option>

          <option value="high">High</option>
        </select>

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            cursor: "pointer",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Create Task
        </button>

      </form>

      <hr
        style={{
          margin: "30px 0",
        }}
      />

      {/* TASK LIST */}

      {
        tasks.length === 0 ? (

          <p style={{ color: "white" }}>
            No Tasks Found
          </p>

        ) : (

          tasks.map((task) => (

            <div
              key={task._id}
              style={{
                border: "1px solid gray",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
                background: "#0f172a",
              }}
            >

              <h3
                style={{
                  color: "white",
                }}
              >
                {task.title}
              </h3>

              <p
                style={{
                  color: "#cbd5e1",
                }}
              >
                {task.description}
              </p>

              <p
                style={{
                  color:
                    task.status === "completed"
                      ? "lime"
                      : "orange",
                }}
              >
                Status: <b>{task.status}</b>
              </p>

              <p
                style={{
                  color:
                    task.priority === "high"
                      ? "red"
                      : task.priority === "medium"
                      ? "orange"
                      : "lime",
                }}
              >
                Priority: <b>{task.priority}</b>
              </p>

              {
                task.status !== "completed" && (

                  <button
                    onClick={() =>
                      updateStatus(task._id)
                    }
                    style={{
                      background: "green",
                      color: "white",
                      border: "none",
                      padding: "10px 16px",
                      cursor: "pointer",
                      marginTop: "10px",
                      marginRight: "10px",
                      borderRadius: "6px",
                    }}
                  >
                    Mark Completed
                  </button>

                )
              }

              <button
                onClick={() =>
                  deleteTask(task._id)
                }
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "10px 16px",
                  cursor: "pointer",
                  marginTop: "10px",
                  borderRadius: "6px",
                }}
              >
                Delete
              </button>

            </div>

          ))

        )
      }

    </div>

  );
}

export default Dashboard;