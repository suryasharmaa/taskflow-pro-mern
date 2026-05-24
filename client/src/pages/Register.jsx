import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

function Register() {

  const navigate = useNavigate();

  // =========================
  // FORM STATE
  // =========================
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // DESTRUCTURE FORM DATA
  // =========================
  const {
    fullName,
    email,
    password,
  } = formData;

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // =========================
  // HANDLE SUBMIT
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    // =========================
    // VALIDATION
    // =========================
    if (!fullName || !email || !password) {

      alert("All fields are required");

      return;
    }

    try {

      setLoading(true);

      const res = await API.post(
        "/auth/register",
        formData
      );

      console.log(res.data);

      alert("Registration Successful");

      // =========================
      // REDIRECT TO LOGIN
      // =========================
      navigate("/");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
      }}
    >

      <div
        style={{
          width: "400px",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "10px",
        }}
      >

        <h1
          style={{
            color: "white",
            marginBottom: "20px",
          }}
        >
          Register
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name"
            value={fullName}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "none",
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={email}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "none",
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={password}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "none",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {
              loading
                ? "Registering..."
                : "Register"
            }
          </button>

        </form>

        <p
          style={{
            marginTop: "20px",
            color: "white",
          }}
        >
          Already have account?
        </p>

        <Link
          to="/"
          style={{
            color: "#60a5fa",
            textDecoration: "none",
          }}
        >
          Login Here
        </Link>

      </div>

    </div>
  );
}

export default Register;