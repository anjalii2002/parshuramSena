// import React, { useState, useEffect } from "react";
// import AddUserModal from "./AddUserModal";
// import EditUserModal from "./EditUserModal";
// import { data } from "react-router-dom";

// const UserTable = () => {
//   const [users, setUsers] = useState([]);
//   const [showAdd, setShowAdd] = useState(false);
//   const [showEdit, setShowEdit] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);

//   // Users fetch karna
//   useEffect(() => {
//     fetch("http://localhost:5000/api/users")
//       .then(res => res.json())
//       .then(data => setUsers(data))
//       .catch(err => console.error(err));
//   }, []);
//   console.log(users);

//   const handleDelete = async (id) => {
//     if (window.confirm("क्या आप सच में इस यूज़र को हटाना चाहते हैं?")) {
//       await fetch(`/api/users/${id}`, { method: "DELETE" });
//       setUsers(users.filter(u => u._id !== id));
//     }
//   };

//   return (
//     <>
//     <style>{
//         `
//         /* ===== Layout ===== */
// .admin-container {
//   display: flex;
//   flex-direction: column;
//   height: 100vh;
//   font-family: "Segoe UI", sans-serif;
// }

// .admin-navbar {
//   background: #2c3e50;
//   color: white;
//   padding: 15px 30px;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
// }

// .admin-navbar h1 {
//   margin: 0;
// }

// .nav-actions button {
//   margin-left: 10px;
// }

// /* Sidebar */
// .admin-body {
//   display: flex;
//   flex: 1;
// }

// .admin-sidebar {
//   width: 220px;
//   background: #34495e;
//   color: white;
//   padding: 20px;
// }

// .admin-sidebar ul {
//   list-style: none;
//   padding: 0;
// }

// .admin-sidebar li {
//   margin: 15px 0;
//   padding: 10px;
//   cursor: pointer;
//   border-radius: 6px;
// }

// .admin-sidebar li:hover, .admin-sidebar .active {
//   background: #1abc9c;
// }

// /* Main content */
// .user-container {
//   flex: 1;
//   padding: 30px;
//   background: #f4f6f9;
//   overflow-y: auto;
// }

// .header {
//   display: flex;
//   justify-content: space-between;
//   margin-bottom: 20px;
// }

// /* Table */
// .user-table {
//   width: 100%;
//   border-collapse: collapse;
//   background: #fff;
//   box-shadow: 0 2px 6px rgba(0,0,0,0.1);
// }

// .user-table th, .user-table td {
//   border: 1px solid #ddd;
//   padding: 12px;
//   text-align: left;
// }

// .user-table th {
//   background: #f4f6f9;
// }

// /* Buttons */
// .btn-primary, .btn-edit, .btn-delete, .btn-secondary {
//   padding: 6px 12px;
//   margin: 2px;
//   border: none;
//   cursor: pointer;
//   border-radius: 4px;
//   font-weight: 500;
// }

// .btn-primary { background: #007bff; color: #fff; }
// .btn-edit { background: #f39c12; color: #fff; }
// .btn-delete { background: #e74c3c; color: #fff; }
// .btn-secondary { background: #6c757d; color: #fff; }
// `}</style>
//     <div className="admin-container">
      
//       {/* ===== Navbar ===== */}
//       <header className="admin-navbar">
//         <h1>एडमिन पैनल</h1>
//         <div className="nav-actions">
//           <button className="btn-secondary">प्रोफ़ाइल</button>
//           <button className="btn-secondary">लॉगआउट</button>
//         </div>
//       </header>

//       <div className="admin-body">
//         {/* ===== Sidebar ===== */}
//         <aside className="admin-sidebar">
//           <ul>
//             <li>डैशबोर्ड</li>
//             <li className="active">यूज़र प्रबंधन</li>
//             <li>सेटिंग्स</li>
//             <li>रिपोर्ट्स</li>
//           </ul>
//         </aside>

//         {/* ===== Main Content ===== */}
//         <main className="user-container">
//           <div className="header">
//             <h2>यूज़र प्रबंधन</h2>
//             <button className="btn-primary" onClick={() => setShowAdd(true)}>
//               + नया यूज़र जोड़ें
//             </button>
//           </div>

//           <table className="user-table">
//             <thead>
//               <tr>
//                 <th>नाम</th>
//                 <th>ईमेल</th>
//                 <th>भूमिका</th>
//                 <th>कार्रवाई</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map(user => (
//                 <tr key={user._id}>
//                   <td>{user.name}</td>
//                   <td>{user.email}</td>
//                   <td>{user.role}</td>
//                   <td>
//                     <button 
//                       className="btn-edit" 
//                       onClick={() => { setCurrentUser(user); setShowEdit(true); }}>
//                       संपादित करें
//                     </button>
//                     <button 
//                       className="btn-delete" 
//                       onClick={() => handleDelete(user._id)}>
//                       हटाएं
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* Modals */}
//           {showAdd && <AddUserModal close={() => setShowAdd(false)} setUsers={setUsers} />}
//           {showEdit && <EditUserModal user={currentUser} close={() => setShowEdit(false)} setUsers={setUsers} />}
//         </main>
//       </div>
//     </div></>
//   );
// };

// export default UserTable;

import React, { useState, useEffect } from "react";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Users fetch karna
  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("क्या आप सच में इस यूज़र को हटाना चाहते हैं?")) {
      await fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" });
      setUsers(users.filter(u => u._id !== id));
    }
  };

  return (
    <>
    <style>{`
      /* ===== Layout ===== */
      .admin-container {
        display: flex;
        flex-direction: column;
        height: 100vh;
        font-family: "Segoe UI", sans-serif;
      }

      .admin-navbar {
        background: #2c3e50;
        color: white;
        padding: 15px 30px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .admin-navbar h1 { margin: 0; }

      .nav-actions button { margin-left: 10px; }

      /* Sidebar */
      .admin-body { display: flex; flex: 1; }

      .admin-sidebar {
        width: 220px;
        background: #34495e;
        color: white;
        padding: 20px;
      }

      .admin-sidebar ul { list-style: none; padding: 0; }
      .admin-sidebar li {
        margin: 15px 0;
        padding: 10px;
        cursor: pointer;
        border-radius: 6px;
      }
      .admin-sidebar li:hover, .admin-sidebar .active { background: #1abc9c; }

      /* Main content */
      .user-container {
        flex: 1;
        padding: 30px;
        background: #f4f6f9;
        overflow-y: auto;
      }

      .header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 20px;
      }

      /* Table */
      .user-table {
        width: 100%;
        border-collapse: collapse;
        background: #fff;
        box-shadow: 0 2px 6px rgba(0,0,0,0.1);
      }
      .user-table th, .user-table td {
        border: 1px solid #ddd;
        padding: 12px;
        text-align: left;
      }
      .user-table th { background: #f4f6f9; }

      /* Buttons */
      .btn-primary, .btn-edit, .btn-delete, .btn-secondary {
        padding: 6px 12px;
        margin: 2px;
        border: none;
        cursor: pointer;
        border-radius: 4px;
        font-weight: 500;
      }
      .btn-primary { background: #007bff; color: #fff; }
      .btn-edit { background: #f39c12; color: #fff; }
      .btn-delete { background: #e74c3c; color: #fff; }
      .btn-secondary { background: #6c757d; color: #fff; }
    `}</style>

    <div className="admin-container">
      {/* ===== Navbar ===== */}
      <header className="admin-navbar">
        <h1>एडमिन पैनल</h1>
        <div className="nav-actions">
          <button className="btn-secondary">प्रोफ़ाइल</button>
          <button className="btn-secondary">लॉगआउट</button>
        </div>
      </header>

      <div className="admin-body">
        {/* ===== Sidebar ===== */}
        <aside className="admin-sidebar">
          <ul>
            <li>डैशबोर्ड</li>
            <li className="active">यूज़र प्रबंधन</li>
            <li>सेटिंग्स</li>
            <li>रिपोर्ट्स</li>
          </ul>
        </aside>

        {/* ===== Main Content ===== */}
        <main className="user-container">
          <div className="header">
            <h2>यूज़र प्रबंधन</h2>
            <button className="btn-primary" onClick={() => setShowAdd(true)}>
              + नया यूज़र जोड़ें
            </button>
          </div>

          <table className="user-table">
            <thead>
              <tr>
                <th>नाम</th>
                <th>ईमेल</th>
                <th>भूमिका</th>
                <th>कार्रवाई</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.personal?.name || "N/A"}</td>
                  <td>{user.personal?.email || "N/A"}</td>
                  <td>{user.role || "user"}</td>
                  <td>
                    <button 
                      className="btn-edit" 
                      onClick={() => { setCurrentUser(user); setShowEdit(true); }}>
                      संपादित करें
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(user._id)}>
                      हटाएं
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Modals */}
          {showAdd && <AddUserModal close={() => setShowAdd(false)} setUsers={setUsers} />}
          {showEdit && <EditUserModal user={currentUser} close={() => setShowEdit(false)} setUsers={setUsers} />}
        </main>
      </div>
    </div>
    </>
  );
};

export default UserTable;

