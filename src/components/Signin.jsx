// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom"; // ✅ import

// const SignIn = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//     const navigate = useNavigate(); // ✅ useNavigate hook


//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:5000/api/admin/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password })
//       });

//       const data = await res.json();

//       if (res.status === 200) {
//         setSuccess(data.message);
//         setError("");
//                 navigate("/admin"); // ✅ redirect after successful login

//         console.log("Admin logged in:", data.admin);
//       } else {
//         setError(data.message);
//         setSuccess("");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Server error");
//       setSuccess("");
//     }
//   };

//   return (
//     <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
//       <form onSubmit={handleSubmit} style={{ width: "300px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
//         <h2 style={{ textAlign: "center" }}>Admin Sign-In</h2>
//         {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
//         {success && <p style={{ color: "green", textAlign: "center" }}>{success}</p>}
//         <div style={{ marginBottom: "15px" }}>
//           <label>Email</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             style={{ width: "100%", padding: "8px", marginTop: "5px" }}
//           />
//         </div>
//         <div style={{ marginBottom: "15px" }}>
//           <label>Password</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             style={{ width: "100%", padding: "8px", marginTop: "5px" }}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px" }}>
//           Sign In
//         </button>
//       </form>
//     </div>
//   );
// };

// export default SignIn;


import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await login(email, password);
    if (success) {
      // navigate("/admin"); // ✅ redirect after successful login
            navigate("/admin/users"); // ✅ redirect after successful login

    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
      <form
        onSubmit={handleSubmit}
        style={{ width: "300px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}
      >
        <h2 style={{ textAlign: "center" }}>Admin Sign-In</h2>
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <button
          type="submit"
          style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px" }}
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default SignIn;
