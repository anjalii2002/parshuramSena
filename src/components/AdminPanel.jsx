// import React, { useState, useEffect } from 'react';
// import { Users, Search, Filter, Edit, Trash2, Eye, Plus, Settings, Bell, LogOut, Home, BarChart3, UserCheck, Shield } from 'lucide-react';

// const AdminPanel = () => {
//   const [users, setUsers] = useState([]);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [currentView, setCurrentView] = useState('dashboard');
//   const [loading, setLoading] = useState(true);

//   // Mock data for demonstration
//   useEffect(() => {
//     setTimeout(() => {
//       setUsers([
//         {
//           id: 1,
//           name: 'राम शर्मा',
//           email: 'ram.sharma@email.com',
//           phone: '+91 98765 43210',
//           role: 'सदस्य',
//           status: 'active',
//           joinDate: '2024-01-15',
//           lastLogin: '2024-01-20',
//           avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//           address: 'दिल्ली, भारत',
//           department: 'सामाजिक सेवा'
//         },
//         {
//           id: 2,
//           name: 'सीता देवी',
//           email: 'sita.devi@email.com',
//           phone: '+91 87654 32109',
//           role: 'प्रबंधक',
//           status: 'active',
//           joinDate: '2023-12-10',
//           lastLogin: '2024-01-19',
//           avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//           address: 'मुंबई, भारत',
//           department: 'प्रशासन'
//         },
//         {
//           id: 3,
//           name: 'अर्जुन पटेल',
//           email: 'arjun.patel@email.com',
//           phone: '+91 76543 21098',
//           role: 'सदस्य',
//           status: 'inactive',
//           joinDate: '2024-01-05',
//           lastLogin: '2024-01-18',
//           avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//           address: 'अहमदाबाद, भारत',
//           department: 'धार्मिक कार्य'
//         },
//         {
//           id: 4,
//           name: 'गीता शर्मा',
//           email: 'geeta.sharma@email.com',
//           phone: '+91 65432 10987',
//           role: 'सदस्य',
//           status: 'active',
//           joinDate: '2023-11-20',
//           lastLogin: '2024-01-20',
//           avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//           address: 'जयपुर, भारत',
//           department: 'शिक्षा सेवा'
//         },
//         {
//           id: 5,
//           name: 'विकास गुप्ता',
//           email: 'vikas.gupta@email.com',
//           phone: '+91 54321 09876',
//           role: 'एडमिन',
//           status: 'active',
//           joinDate: '2023-10-15',
//           lastLogin: '2024-01-20',
//           avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//           address: 'कोलकाता, भारत',
//           department: 'तकनीकी'
//         }
//       ]);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const filteredUsers = users.filter(user => {
//     const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
//     return matchesSearch && matchesFilter;
//   });

//   const handleViewProfile = (user) => {
//     setSelectedUser(user);
//     setCurrentView('profile');
//   };

//   const handleDeleteUser = (userId) => {
//     if (window.confirm('क्या आप वाकई इस उपयोगकर्ता को हटाना चाहते हैं?')) {
//       setUsers(users.filter(user => user.id !== userId));
//     }
//   };

//   const renderSidebar = () => (
//     <div className="sidebar">
//       <div className="sidebar-header">
//         <div className="logo">
//           <Shield className="logo-icon" />
//           <span>परशुराम सेना</span>
//         </div>
//       </div>
      
//       <nav className="sidebar-nav">
//         <button 
//           className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
//           onClick={() => setCurrentView('dashboard')}
//         >
//           <Home size={20} />
//           <span>डैशबोर्ड</span>
//         </button>
//         <button 
//           className={`nav-item ${currentView === 'users' ? 'active' : ''}`}
//           onClick={() => setCurrentView('users')}
//         >
//           <Users size={20} />
//           <span>उपयोगकर्ता</span>
//         </button>
//         <button className="nav-item">
//           <BarChart3 size={20} />
//           <span>रिपोर्ट्स</span>
//         </button>
//         <button className="nav-item">
//           <Settings size={20} />
//           <span>सेटिंग्स</span>
//         </button>
//       </nav>
//     </div>
//   );

//   const renderHeader = () => (
//     <header className="header">
//       <div className="header-left">
//         <h1 className="page-title">
//           {currentView === 'dashboard' && 'डैशबोर्ड'}
//           {currentView === 'users' && 'उपयोगकर्ता प्रबंधन'}
//           {currentView === 'profile' && 'उपयोगकर्ता प्रोफाइल'}
//         </h1>
//       </div>
//       <div className="header-right">
//         <button className="header-btn">
//           <Bell size={20} />
//         </button>
//         <div className="admin-profile">
//           <img src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1" alt="Admin" />
//           <span>एडमिन</span>
//         </div>
//         <button className="header-btn logout-btn">
//           <LogOut size={20} />
//         </button>
//       </div>
//     </header>
//   );

//   const renderDashboard = () => (
//     <div className="dashboard">
//       <div className="stats-grid">
//         <div className="stat-card">
//           <div className="stat-icon users-icon">
//             <Users size={24} />
//           </div>
//           <div className="stat-content">
//             <h3>कुल सदस्य</h3>
//             <p className="stat-number">{users.length}</p>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon active-icon">
//             <UserCheck size={24} />
//           </div>
//           <div className="stat-content">
//             <h3>सक्रिय सदस्य</h3>
//             <p className="stat-number">{users.filter(u => u.status === 'active').length}</p>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon inactive-icon">
//             <Users size={24} />
//           </div>
//           <div className="stat-content">
//             <h3>निष्क्रिय सदस्य</h3>
//             <p className="stat-number">{users.filter(u => u.status === 'inactive').length}</p>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon admin-icon">
//             <Shield size={24} />
//           </div>
//           <div className="stat-content">
//             <h3>एडमिन</h3>
//             <p className="stat-number">{users.filter(u => u.role === 'एडमिन').length}</p>
//           </div>
//         </div>
//       </div>
      
//       <div className="recent-activity">
//         <h2>हाल की गतिविधि</h2>
//         <div className="activity-list">
//           <div className="activity-item">
//             <div className="activity-icon">
//               <Plus size={16} />
//             </div>
//             <div className="activity-content">
//               <p>नया सदस्य जोड़ा गया: राम शर्मा</p>
//               <span className="activity-time">2 घंटे पहले</span>
//             </div>
//           </div>
//           <div className="activity-item">
//             <div className="activity-icon">
//               <Edit size={16} />
//             </div>
//             <div className="activity-content">
//               <p>प्रोफाइल अपडेट: सीता देवी</p>
//               <span className="activity-time">4 घंटे पहले</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   const renderUsersTable = () => (
//     <div className="users-section">
//       <div className="users-header">
//         <div className="search-filter">
//           <div className="search-box">
//             <Search size={20} />
//             <input
//               type="text"
//               placeholder="सदस्य खोजें..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <select 
//             className="filter-select"
//             value={filterStatus}
//             onChange={(e) => setFilterStatus(e.target.value)}
//           >
//             <option value="all">सभी स्थिति</option>
//             <option value="active">सक्रिय</option>
//             <option value="inactive">निष्क्रिय</option>
//           </select>
//         </div>
//         <button className="add-user-btn">
//           <Plus size={20} />
//           नया सदस्य जोड़ें
//         </button>
//       </div>

//       {loading ? (
//         <div className="loading">लोड हो रहा है...</div>
//       ) : (
//         <div className="table-container">
//           <table className="users-table">
//             <thead>
//               <tr>
//                 <th>सदस्य</th>
//                 <th>ईमेल</th>
//                 <th>फोन</th>
//                 <th>भूमिका</th>
//                 <th>स्थिति</th>
//                 <th>शामिल होने की तारीख</th>
//                 <th>कार्य</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredUsers.map(user => (
//                 <tr key={user.id}>
//                   <td>
//                     <div className="user-info">
//                       <img src={user.avatar} alt={user.name} className="user-avatar" />
//                       <div>
//                         <div className="user-name">{user.name}</div>
//                         <div className="user-department">{user.department}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td>{user.email}</td>
//                   <td>{user.phone}</td>
//                   <td>
//                     <span className={`role-badge ${user.role.toLowerCase()}`}>
//                       {user.role}
//                     </span>
//                   </td>
//                   <td>
//                     <span className={`status-badge ${user.status}`}>
//                       {user.status === 'active' ? 'सक्रिय' : 'निष्क्रिय'}
//                     </span>
//                   </td>
//                   <td>{user.joinDate}</td>
//                   <td>
//                     <div className="action-buttons">
//                       <button 
//                         className="action-btn view-btn"
//                         onClick={() => handleViewProfile(user)}
//                         title="प्रोफाइल देखें"
//                       >
//                         <Eye size={16} />
//                       </button>
//                       <button className="action-btn edit-btn" title="संपादित करें">
//                         <Edit size={16} />
//                       </button>
//                       <button 
//                         className="action-btn delete-btn"
//                         onClick={() => handleDeleteUser(user.id)}
//                         title="हटाएं"
//                       >
//                         <Trash2 size={16} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );

//   const renderUserProfile = () => (
//     <div className="profile-section">
//       <div className="profile-header">
//         <button 
//           className="back-btn"
//           onClick={() => setCurrentView('users')}
//         >
//           ← वापस जाएं
//         </button>
//       </div>
      
//       {selectedUser && (
//         <div className="profile-content">
//           <div className="profile-card">
//             <div className="profile-avatar-section">
//               <img src={selectedUser.avatar} alt={selectedUser.name} className="profile-avatar" />
//               <div className="profile-basic-info">
//                 <h2>{selectedUser.name}</h2>
//                 <p className="profile-role">{selectedUser.role}</p>
//                 <span className={`status-badge ${selectedUser.status}`}>
//                   {selectedUser.status === 'active' ? 'सक्रिय' : 'निष्क्रिय'}
//                 </span>
//               </div>
//             </div>
            
//             <div className="profile-details">
//               <div className="detail-section">
//                 <h3>संपर्क जानकारी</h3>
//                 <div className="detail-grid">
//                   <div className="detail-item">
//                     <label>ईमेल:</label>
//                     <span>{selectedUser.email}</span>
//                   </div>
//                   <div className="detail-item">
//                     <label>फोन:</label>
//                     <span>{selectedUser.phone}</span>
//                   </div>
//                   <div className="detail-item">
//                     <label>पता:</label>
//                     <span>{selectedUser.address}</span>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="detail-section">
//                 <h3>संगठन जानकारी</h3>
//                 <div className="detail-grid">
//                   <div className="detail-item">
//                     <label>विभाग:</label>
//                     <span>{selectedUser.department}</span>
//                   </div>
//                   <div className="detail-item">
//                     <label>शामिल होने की तारीख:</label>
//                     <span>{selectedUser.joinDate}</span>
//                   </div>
//                   <div className="detail-item">
//                     <label>अंतिम लॉगिन:</label>
//                     <span>{selectedUser.lastLogin}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="profile-actions">
//               <button className="btn btn-primary">प्रोफाइल संपादित करें</button>
//               <button className="btn btn-secondary">पासवर्ड रीसेट करें</button>
//               <button className="btn btn-danger">खाता निष्क्रिय करें</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   return (
//     <>
//     <style>
//         {
//             `
//             /* Admin Panel Styles */
// .admin-panel {
//   display: flex;
//   min-height: 100vh;
//   background-color: #f8fafc;
//   font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
// }

// /* Sidebar Styles */
// .sidebar {
//   width: 280px;
//   background: linear-gradient(180deg, #1e293b 0%, #334155 100%);
//   color: white;
//   position: fixed;
//   height: 100vh;
//   left: 0;
//   top: 0;
//   z-index: 1000;
//   box-shadow: 4px 0 15px rgba(0, 0, 0, 0.1);
// }

// .sidebar-header {
//   padding: 25px 20px;
//   border-bottom: 1px solid rgba(255, 255, 255, 0.1);
// }

// .logo {
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   font-size: 20px;
//   font-weight: 700;
//   color: #fbbf24;
// }

// .logo-icon {
//   color: #f59e0b;
// }

// .sidebar-nav {
//   padding: 20px 0;
// }

// .nav-item {
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   width: 100%;
//   padding: 15px 20px;
//   background: none;
//   border: none;
//   color: #cbd5e1;
//   font-size: 16px;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   text-align: left;
// }

// .nav-item:hover {
//   background-color: rgba(255, 255, 255, 0.1);
//   color: white;
//   padding-left: 25px;
// }

// .nav-item.active {
//   background-color: #f59e0b;
//   color: white;
//   border-right: 4px solid #fbbf24;
// }

// /* Main Content */
// .main-content {
//   flex: 1;
//   margin-left: 280px;
//   display: flex;
//   flex-direction: column;
// }

// /* Header */
// .header {
//   background: white;
//   padding: 20px 30px;
//   border-bottom: 1px solid #e2e8f0;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
// }

// .page-title {
//   font-size: 28px;
//   font-weight: 700;
//   color: #1e293b;
//   margin: 0;
// }

// .header-right {
//   display: flex;
//   align-items: center;
//   gap: 20px;
// }

// .header-btn {
//   background: none;
//   border: none;
//   padding: 10px;
//   border-radius: 8px;
//   cursor: pointer;
//   color: #64748b;
//   transition: all 0.3s ease;
// }

// .header-btn:hover {
//   background-color: #f1f5f9;
//   color: #1e293b;
// }

// .logout-btn:hover {
//   background-color: #fee2e2;
//   color: #dc2626;
// }

// .admin-profile {
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 8px 15px;
//   background-color: #f8fafc;
//   border-radius: 25px;
//   border: 1px solid #e2e8f0;
// }

// .admin-profile img {
//   width: 35px;
//   height: 35px;
//   border-radius: 50%;
//   object-fit: cover;
// }

// .admin-profile span {
//   font-weight: 600;
//   color: #1e293b;
// }

// /* Content Area */
// .content {
//   flex: 1;
//   padding: 30px;
//   overflow-y: auto;
// }

// /* Dashboard Styles */
// .dashboard {
//   max-width: 1200px;
// }

// .stats-grid {
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//   gap: 25px;
//   margin-bottom: 40px;
// }

// .stat-card {
//   background: white;
//   padding: 25px;
//   border-radius: 12px;
//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
//   display: flex;
//   align-items: center;
//   gap: 20px;
//   transition: transform 0.3s ease, box-shadow 0.3s ease;
// }

// .stat-card:hover {
//   transform: translateY(-5px);
//   box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
// }

// .stat-icon {
//   width: 60px;
//   height: 60px;
//   border-radius: 12px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: white;
// }

// .users-icon { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
// .active-icon { background: linear-gradient(135deg, #10b981, #059669); }
// .inactive-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
// .admin-icon { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }

// .stat-content h3 {
//   font-size: 14px;
//   color: #64748b;
//   margin: 0 0 8px 0;
//   font-weight: 500;
// }

// .stat-number {
//   font-size: 32px;
//   font-weight: 700;
//   color: #1e293b;
//   margin: 0;
// }

// .recent-activity {
//   background: white;
//   padding: 30px;
//   border-radius: 12px;
//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
// }

// .recent-activity h2 {
//   font-size: 20px;
//   color: #1e293b;
//   margin: 0 0 25px 0;
//   font-weight: 600;
// }

// .activity-list {
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
// }

// .activity-item {
//   display: flex;
//   align-items: center;
//   gap: 15px;
//   padding: 15px;
//   background-color: #f8fafc;
//   border-radius: 8px;
//   border-left: 4px solid #3b82f6;
// }

// .activity-icon {
//   width: 35px;
//   height: 35px;
//   background-color: #3b82f6;
//   color: white;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }

// .activity-content p {
//   margin: 0 0 5px 0;
//   color: #1e293b;
//   font-weight: 500;
// }

// .activity-time {
//   font-size: 12px;
//   color: #64748b;
// }

// /* Users Section */
// .users-section {
//   max-width: 1400px;
// }

// .users-header {
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 25px;
//   flex-wrap: wrap;
//   gap: 20px;
// }

// .search-filter {
//   display: flex;
//   gap: 15px;
//   align-items: center;
// }

// .search-box {
//   position: relative;
//   display: flex;
//   align-items: center;
// }

// .search-box svg {
//   position: absolute;
//   left: 12px;
//   color: #64748b;
//   z-index: 1;
// }

// .search-box input {
//   padding: 12px 12px 12px 45px;
//   border: 2px solid #e2e8f0;
//   border-radius: 8px;
//   font-size: 14px;
//   width: 300px;
//   transition: border-color 0.3s ease;
// }

// .search-box input:focus {
//   outline: none;
//   border-color: #3b82f6;
// }

// .filter-select {
//   padding: 12px 15px;
//   border: 2px solid #e2e8f0;
//   border-radius: 8px;
//   font-size: 14px;
//   background: white;
//   cursor: pointer;
//   transition: border-color 0.3s ease;
// }

// .filter-select:focus {
//   outline: none;
//   border-color: #3b82f6;
// }

// .add-user-btn {
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   padding: 12px 20px;
//   background: linear-gradient(135deg, #3b82f6, #1d4ed8);
//   color: white;
//   border: none;
//   border-radius: 8px;
//   font-size: 14px;
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.3s ease;
// }

// .add-user-btn:hover {
//   transform: translateY(-2px);
//   box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
// }

// .loading {
//   text-align: center;
//   padding: 50px;
//   font-size: 18px;
//   color: #64748b;
// }

// /* Table Styles */
// .table-container {
//   background: white;
//   border-radius: 12px;
//   overflow: hidden;
//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
// }

// .users-table {
//   width: 100%;
//   border-collapse: collapse;
// }

// .users-table th {
//   background: linear-gradient(135deg, #f8fafc, #e2e8f0);
//   padding: 20px 15px;
//   text-align: left;
//   font-weight: 600;
//   color: #1e293b;
//   font-size: 14px;
//   border-bottom: 2px solid #e2e8f0;
// }

// .users-table td {
//   padding: 20px 15px;
//   border-bottom: 1px solid #f1f5f9;
//   vertical-align: middle;
// }

// .users-table tr:hover {
//   background-color: #f8fafc;
// }

// .user-info {
//   display: flex;
//   align-items: center;
//   gap: 12px;
// }

// .user-avatar {
//   width: 45px;
//   height: 45px;
//   border-radius: 50%;
//   object-fit: cover;
//   border: 2px solid #e2e8f0;
// }

// .user-name {
//   font-weight: 600;
//   color: #1e293b;
//   margin-bottom: 4px;
// }

// .user-department {
//   font-size: 12px;
//   color: #64748b;
// }

// .role-badge {
//   padding: 6px 12px;
//   border-radius: 20px;
//   font-size: 12px;
//   font-weight: 600;
//   text-transform: uppercase;
// }

// .role-badge.सदस्य {
//   background-color: #dbeafe;
//   color: #1d4ed8;
// }

// .role-badge.प्रबंधक {
//   background-color: #fef3c7;
//   color: #d97706;
// }

// .role-badge.एडमिन {
//   background-color: #ede9fe;
//   color: #7c3aed;
// }

// .status-badge {
//   padding: 6px 12px;
//   border-radius: 20px;
//   font-size: 12px;
//   font-weight: 600;
// }

// .status-badge.active {
//   background-color: #dcfce7;
//   color: #166534;
// }

// .status-badge.inactive {
//   background-color: #fee2e2;
//   color: #dc2626;
// }

// .action-buttons {
//   display: flex;
//   gap: 8px;
// }

// .action-btn {
//   padding: 8px;
//   border: none;
//   border-radius: 6px;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }

// .view-btn {
//   background-color: #dbeafe;
//   color: #1d4ed8;
// }

// .view-btn:hover {
//   background-color: #3b82f6;
//   color: white;
// }

// .edit-btn {
//   background-color: #fef3c7;
//   color: #d97706;
// }

// .edit-btn:hover {
//   background-color: #f59e0b;
//   color: white;
// }

// .delete-btn {
//   background-color: #fee2e2;
//   color: #dc2626;
// }

// .delete-btn:hover {
//   background-color: #dc2626;
//   color: white;
// }

// /* Profile Section */
// .profile-section {
//   max-width: 1000px;
// }

// .profile-header {
//   margin-bottom: 30px;
// }

// .back-btn {
//   padding: 10px 20px;
//   background: none;
//   border: 2px solid #e2e8f0;
//   border-radius: 8px;
//   color: #64748b;
//   cursor: pointer;
//   font-size: 14px;
//   transition: all 0.3s ease;
// }

// .back-btn:hover {
//   background-color: #f1f5f9;
//   border-color: #3b82f6;
//   color: #3b82f6;
// }

// .profile-card {
//   background: white;
//   border-radius: 12px;
//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
//   overflow: hidden;
// }

// .profile-avatar-section {
//   background: linear-gradient(135deg, #3b82f6, #1d4ed8);
//   padding: 40px;
//   text-align: center;
//   color: white;
// }

// .profile-avatar {
//   width: 120px;
//   height: 120px;
//   border-radius: 50%;
//   object-fit: cover;
//   border: 4px solid white;
//   margin-bottom: 20px;
// }

// .profile-basic-info h2 {
//   font-size: 28px;
//   margin: 0 0 10px 0;
//   font-weight: 700;
// }

// .profile-role {
//   font-size: 16px;
//   margin: 0 0 15px 0;
//   opacity: 0.9;
// }

// .profile-details {
//   padding: 40px;
// }

// .detail-section {
//   margin-bottom: 35px;
// }

// .detail-section h3 {
//   font-size: 20px;
//   color: #1e293b;
//   margin: 0 0 20px 0;
//   font-weight: 600;
//   border-bottom: 2px solid #e2e8f0;
//   padding-bottom: 10px;
// }

// .detail-grid {
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//   gap: 20px;
// }

// .detail-item {
//   display: flex;
//   flex-direction: column;
//   gap: 5px;
// }

// .detail-item label {
//   font-size: 14px;
//   color: #64748b;
//   font-weight: 600;
// }

// .detail-item span {
//   font-size: 16px;
//   color: #1e293b;
//   font-weight: 500;
// }

// .profile-actions {
//   padding: 30px 40px;
//   background-color: #f8fafc;
//   display: flex;
//   gap: 15px;
//   flex-wrap: wrap;
// }

// .btn {
//   padding: 12px 24px;
//   border: none;
//   border-radius: 8px;
//   font-size: 14px;
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.3s ease;
// }

// .btn-primary {
//   background: linear-gradient(135deg, #3b82f6, #1d4ed8);
//   color: white;
// }

// .btn-primary:hover {
//   transform: translateY(-2px);
//   box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
// }

// .btn-secondary {
//   background-color: #f1f5f9;
//   color: #64748b;
//   border: 2px solid #e2e8f0;
// }

// .btn-secondary:hover {
//   background-color: #e2e8f0;
//   color: #1e293b;
// }

// .btn-danger {
//   background-color: #fee2e2;
//   color: #dc2626;
//   border: 2px solid #fecaca;
// }

// .btn-danger:hover {
//   background-color: #dc2626;
//   color: white;
// }

// /* Responsive Design */
// @media (max-width: 1024px) {
//   .sidebar {
//     width: 250px;
//   }
  
//   .main-content {
//     margin-left: 250px;
//   }
  
//   .stats-grid {
//     grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//   }
// }

// @media (max-width: 768px) {
//   .sidebar {
//     transform: translateX(-100%);
//     transition: transform 0.3s ease;
//   }
  
//   .main-content {
//     margin-left: 0;
//   }
  
//   .header {
//     padding: 15px 20px;
//   }
  
//   .page-title {
//     font-size: 24px;
//   }
  
//   .content {
//     padding: 20px;
//   }
  
//   .users-header {
//     flex-direction: column;
//     align-items: stretch;
//   }
  
//   .search-filter {
//     flex-direction: column;
//   }
  
//   .search-box input {
//     width: 100%;
//   }
  
//   .users-table {
//     font-size: 14px;
//   }
  
//   .users-table th,
//   .users-table td {
//     padding: 12px 8px;
//   }
  
//   .detail-grid {
//     grid-template-columns: 1fr;
//   }
  
//   .profile-actions {
//     flex-direction: column;
//   }
// }

// @media (max-width: 480px) {
//   .stats-grid {
//     grid-template-columns: 1fr;
//   }
  
//   .stat-card {
//     padding: 20px;
//   }
  
//   .users-table {
//     font-size: 12px;
//   }
  
//   .action-buttons {
//     flex-direction: column;
//     gap: 4px;
//   }
// }`
//         }
//     </style>
//     <div className="admin-panel">
//       {renderSidebar()}
//       <div className="main-content">
//         {renderHeader()}
//         <div className="content">
//           {currentView === 'dashboard' && renderDashboard()}
//           {currentView === 'users' && renderUsersTable()}
//           {currentView === 'profile' && renderUserProfile()}
//         </div>
//       </div>
//     </div>
//     </>
//   );
// };

// export default AdminPanel;


import React, { useState, useEffect } from 'react';
import { Users, Search, Filter, Edit, Trash2, Eye, Plus, Settings, Bell, LogOut, Home, BarChart3, UserCheck, Shield } from 'lucide-react';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentView, setCurrentView] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/users/all', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}` // Ensure token is available
          }
        });
        if (!response.ok) {
          throw new Error(`HTTP त्रुटि: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log('API Response:', data); // Debug log

        // Handle different response structures
        let userArray = [];
        if (Array.isArray(data)) {
          userArray = data; // Direct array response
        } else if (data.data && Array.isArray(data.data)) {
          userArray = data.data; // Response with { success, count, data }
        } else {
          throw new Error('अमान्य API प्रतिक्रिया संरचना');
        }

        // Map API data to match table structure
        const mappedUsers = userArray.map(user => ({
          id: user._id,
          name: user.personal?.name || 'N/A',
          email: user.personal?.email || 'N/A',
          phone: user.personal?.mobile || 'N/A',
          role: user.role === 'user' ? 'सदस्य' : user.role === 'admin' ? 'एडमिन' : 'N/A',
          status: user.profession?.status ? (user.profession.status === 'Employed' || user.profession.status === 'सरकारी' ? 'active' : 'inactive') : 'inactive',
          joinDate: user.createdAt ? new Date(user.createdAt).toISOString().split('T')[0] : '-',
          lastLogin: user.updatedAt ? new Date(user.updatedAt).toISOString().split('T')[0] : '-',
          avatar: user.avatar || `https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1`,
          address: user.personal?.current || user.personal?.permanent || '-',
          department: user.social?.org || '-'
        }));
        setUsers(mappedUsers);
        setLoading(false);
      } catch (err) {
        console.error('Fetch Error:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleViewProfile = (user) => {
    setSelectedUser(user);
    setCurrentView('profile');
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('क्या आप वाकई इस उपयोगकर्ता को हटाना चाहते हैं?')) {
      setUsers(users.filter(user => user.id !== userId));
      // Optional: Add API call to delete user
      // fetch(`http://localhost:5000/api/users/${userId}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
    }
  };

  const renderSidebar = () => (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Shield className="logo-icon" />
          <span>परशुराम सेना</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <button 
          className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentView('dashboard')}
        >
          <Home size={20} />
          <span>डैशबोर्ड</span>
        </button>
        <button 
          className={`nav-item ${currentView === 'users' ? 'active' : ''}`}
          onClick={() => setCurrentView('users')}
        >
          <Users size={20} />
          <span>उपयोगकर्ता</span>
        </button>
        <button className="nav-item">
          <BarChart3 size={20} />
          <span>रिपोर्ट्स</span>
        </button>
        <button className="nav-item">
          <Settings size={20} />
          <span>सेटिंग्स</span>
        </button>
      </nav>
    </div>
  );

  const renderHeader = () => (
    <header className="header">
      <div className="header-left">
        <h1 className="page-title">
          {currentView === 'dashboard' && 'डैशबोर्ड'}
          {currentView === 'users' && 'उपयोगकर्ता प्रबंधन'}
          {currentView === 'profile' && 'उपयोगकर्ता प्रोफाइल'}
        </h1>
      </div>
      <div className="header-right">
        <button className="header-btn">
          <Bell size={20} />
        </button>
        <div className="admin-profile">
          <img src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1" alt="Admin" />
          <span>एडमिन</span>
        </div>
        <button className="header-btn logout-btn">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );

  const renderDashboard = () => (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon users-icon">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <h3>कुल सदस्य</h3>
            <p className="stat-number">{users.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active-icon">
            <UserCheck size={24} />
          </div>
          <div className="stat-content">
            <h3>सक्रिय सदस्य</h3>
            <p className="stat-number">{users.filter(u => u.status === 'active').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon inactive-icon">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <h3>निष्क्रिय सदस्य</h3>
            <p className="stat-number">{users.filter(u => u.status === 'inactive').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon admin-icon">
            <Shield size={24} />
          </div>
          <div className="stat-content">
            <h3>एडमिन</h3>
            <p className="stat-number">{users.filter(u => u.role === 'एडमिन').length}</p>
          </div>
        </div>
      </div>
      
      <div className="recent-activity">
        <h2>हाल की गतिविधि</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">
              <Plus size={16} />
            </div>
            <div className="activity-content">
              <p>नया सदस्य जोड़ा गया: {users[0]?.name || 'राम शर्मा'}</p>
              <span className="activity-time">2 घंटे पहले</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">
              <Edit size={16} />
            </div>
            <div className="activity-content">
              <p>प्रोफाइल अपडेट: {users[1]?.name || 'सीता देवी'}</p>
              <span className="activity-time">4 घंटे पहले</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsersTable = () => (
    <div className="users-section">
      <div className="users-header">
        <div className="search-filter">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="सदस्य खोजें..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">सभी स्थिति</option>
            <option value="active">सक्रिय</option>
            <option value="inactive">निष्क्रिय</option>
          </select>
        </div>
        <button className="add-user-btn">
          <Plus size={20} />
          नया सदस्य जोड़ें
        </button>
      </div>

      {loading ? (
        <div className="loading">लोड हो रहा है...</div>
      ) : error ? (
        <div className="error">त्रुटि: {error}</div>
      ) : (
        <div className="table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>सदस्य</th>
                <th>ईमेल</th>
                <th>फोन</th>
                <th>भूमिका</th>
                <th>स्थिति</th>
                <th>शामिल होने की तारीख</th>
                <th>कार्य</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <img src={user.avatar} alt={user.name} className="user-avatar" />
                      <div>
                        <div className="user-name">{user.name}</div>
                        <div className="user-department">{user.department}</div>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <span className={`role-badge ${user.role.toLowerCase()}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status === 'active' ? 'सक्रिय' : 'निष्क्रिय'}
                    </span>
                  </td>
                  <td>{user.joinDate}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="action-btn view-btn"
                        onClick={() => handleViewProfile(user)}
                        title="प्रोफाइल देखें"
                      >
                        <Eye size={16} />
                      </button>
                      <button className="action-btn edit-btn" title="संपादित करें">
                        <Edit size={16} />
                      </button>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => handleDeleteUser(user.id)}
                        title="हटाएं"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderUserProfile = () => (
    <div className="profile-section">
      <div className="profile-header">
        <button 
          className="back-btn"
          onClick={() => setCurrentView('users')}
        >
          ← वापस जाएं
        </button>
      </div>
      
      {selectedUser && (
        <div className="profile-content">
          <div className="profile-card">
            <div className="profile-avatar-section">
              <img src={selectedUser.avatar} alt={selectedUser.name} className="profile-avatar" />
              <div className="profile-basic-info">
                <h2>{selectedUser.name}</h2>
                <p className="profile-role">{selectedUser.role}</p>
                <span className={`status-badge ${selectedUser.status}`}>
                  {selectedUser.status === 'active' ? 'सक्रिय' : 'निष्क्रिय'}
                </span>
              </div>
            </div>
            
            <div className="profile-details">
              <div className="detail-section">
                <h3>संपर्क जानकारी</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>ईमेल:</label>
                    <span>{selectedUser.email}</span>
                  </div>
                  <div className="detail-item">
                    <label>फोन:</label>
                    <span>{selectedUser.phone}</span>
                  </div>
                  <div className="detail-item">
                    <label>पता:</label>
                    <span>{selectedUser.address}</span>
                  </div>
                </div>
              </div>
              
              <div className="detail-section">
                <h3>संगठन जानकारी</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>विभाग:</label>
                    <span>{selectedUser.department}</span>
                  </div>
                  <div className="detail-item">
                    <label>शामिल होने की तारीख:</label>
                    <span>{selectedUser.joinDate}</span>
                  </div>
                  <div className="detail-item">
                    <label>अंतिम लॉगिन:</label>
                    <span>{selectedUser.lastLogin}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="profile-actions">
              <button className="btn btn-primary">प्रोफाइल संपादित करें</button>
              <button className="btn btn-secondary">पासवर्ड रीसेट करें</button>
              <button className="btn btn-danger">खाता निष्क्रिय करें</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
    <style>
        {`
        /* Admin Panel Styles */
.admin-panel {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Sidebar Styles */
.sidebar {
  width: 280px;
  background: linear-gradient(180deg, #1e293b 0%, #334155 100%);
  color: white;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 1000;
  box-shadow: 4px 0 15px rgba(0, 0, 0, 0.1);
}

.sidebar-header {
  padding: 25px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  font-weight: 700;
  color: #fbbf24;
}

.logo-icon {
  color: #f59e0b;
}

.sidebar-nav {
  padding: 20px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 15px 20px;
  background: none;
  border: none;
  color: #cbd5e1;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  padding-left: 25px;
}

.nav-item.active {
  background-color: #f59e0b;
  color: white;
  border-right: 4px solid #fbbf24;
}

/* Main Content */
.main-content {
  flex: 1;
  margin-left: 280px;
  display: flex;
  flex-direction: column;
}

/* Header */
.header {
  background: white;
  padding: 20px 30px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-btn {
  background: none;
  border: none;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  color: #64748b;
  transition: all 0.3s ease;
}

.header-btn:hover {
  background-color: #f1f5f9;
  color: #1e293b;
}

.logout-btn:hover {
  background-color: #fee2e2;
  color: #dc2626;
}

.admin-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 15px;
  background-color: #f8fafc;
  border-radius: 25px;
  border: 1px solid #e2e8f0;
}

.admin-profile img {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  object-fit: cover;
}

.admin-profile span {
  font-weight: 600;
  color: #1e293b;
}

/* Content Area */
.content {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}

/* Dashboard Styles */
.dashboard {
  max-width: 1200px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.users-icon { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
.active-icon { background: linear-gradient(135deg, #10b981, #059669); }
.inactive-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
.admin-icon { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }

.stat-content h3 {
  font-size: 14px;
  color: #64748b;
  margin: 0 0 8px 0;
  font-weight: 500;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.recent-activity {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.recent-activity h2 {
  font-size: 20px;
  color: #1e293b;
  margin: 0 0 25px 0;
  font-weight: 600;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background-color: #f8fafc;
  border-radius: 8px;
  border-left: 4px solid #3b82f6;
}

.activity-icon {
  width: 35px;
  height: 35px;
  background-color: #3b82f6;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.activity-content p {
  margin: 0 0 5px 0;
  color: #1e293b;
  font-weight: 500;
}

.activity-time {
  font-size: 12px;
  color: #64748b;
}

/* Users Section */
.users-section {
  max-width: 1400px;
}

.users-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 20px;
}

.search-filter {
  display: flex;
  gap: 15px;
  align-items: center;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-box svg {
  position: absolute;
  left: 12px;
  color: #64748b;
  z-index: 1;
}

.search-box input {
  padding: 12px 12px 12px 45px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  width: 300px;
  transition: border-color 0.3s ease;
}

.search-box input:focus {
  outline: none;
  border-color: #3b82f6;
}

.filter-select {
  padding: 12px 15px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s ease;
}

.filter-select:focus {
  outline: none;
  border-color: #3b82f6;
}

.add-user-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-user-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.loading {
  text-align: center;
  padding: 50px;
  font-size: 18px;
  color: #64748b;
}

.error {
  text-align: center;
  padding: 50px;
  font-size: 18px;
  color: #dc2626;
}

/* Table Styles */
.table-container {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.users-table {
  width: 100%;
  border-collapse: collapse;
}

.users-table th {
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
  padding: 20px 15px;
  text-align: left;
  font-weight: 600;
  color: #1e293b;
  font-size: 14px;
  border-bottom: 2px solid #e2e8f0;
}

.users-table td {
  padding: 20px 15px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}

.users-table tr:hover {
  background-color: #f8fafc;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #e2e8f0;
}

.user-name {
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
}

.user-department {
  font-size: 12px;
  color: #64748b;
}

.role-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.role-badge.सदस्य {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.role-badge.एडमिन {
  background-color: #ede9fe;
  color: #7c3aed;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.status-badge.active {
  background-color: #dcfce7;
  color: #166534;
}

.status-badge.inactive {
  background-color: #fee2e2;
  color: #dc2626;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 8px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.view-btn {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.view-btn:hover {
  background-color: #3b82f6;
  color: white;
}

.edit-btn {
  background-color: #fef3c7;
  color: #d97706;
}

.edit-btn:hover {
  background-color: #f59e0b;
  color: white;
}

.delete-btn {
  background-color: #fee2e2;
  color: #dc2626;
}

.delete-btn:hover {
  background-color: #dc2626;
  color: white;
}

/* Profile Section */
.profile-section {
  max-width: 1000px;
}

.profile-header {
  margin-bottom: 30px;
}

.back-btn {
  padding: 10px 20px;
  background: none;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  color: #64748b;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background-color: #f1f5f9;
  border-color: #3b82f6;
  color: #3b82f6;
}

.profile-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.profile-avatar-section {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  padding: 40px;
  text-align: center;
  color: white;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid white;
  margin-bottom: 20px;
}

.profile-basic-info h2 {
  font-size: 28px;
  margin: 0 0 10px 0;
  font-weight: 700;
}

.profile-role {
  font-size: 16px;
  margin: 0 0 15px 0;
  opacity: 0.9;
}

.profile-details {
  padding: 40px;
}

.detail-section {
  margin-bottom: 35px;
}

.detail-section h3 {
  font-size: 20px;
  color: #1e293b;
  margin: 0 0 20px 0;
  font-weight: 600;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 10px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.detail-item label {
  font-size: 14px;
  color: #64748b;
  font-weight: 600;
}

.detail-item span {
  font-size: 16px;
  color: #1e293b;
  font-weight: 500;
}

.profile-actions {
  padding: 30px 40px;
  background-color: #f8fafc;
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.btn-secondary {
  background-color: #f1f5f9;
  color: #64748b;
  border: 2px solid #e2e8f0;
}

.btn-secondary:hover {
  background-color: #e2e8f0;
  color: #1e293b;
}

.btn-danger {
  background-color: #fee2e2;
  color: #dc2626;
  border: 2px solid #fecaca;
}

.btn-danger:hover {
  background-color: #dc2626;
  color: white;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .sidebar {
    width: 250px;
  }
  
  .main-content {
    margin-left: 250px;
  }
  
  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  
  .main-content {
    margin-left: 0;
  }
  
  .header {
    padding: 15px 20px;
  }
  
  .page-title {
    font-size: 24px;
  }
  
  .content {
    padding: 20px;
  }
  
  .users-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-filter {
    flex-direction: column;
  }
  
  .search-box input {
    width: 100%;
  }
  
  .users-table {
    font-size: 14px;
  }
  
  .users-table th,
  .users-table td {
    padding: 12px 8px;
  }
  
  .detail-grid {
    grid-template-columns: 1fr;
  }
  
  .profile-actions {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    padding: 20px;
  }
  
  .users-table {
    font-size: 12px;
  }
  
  .action-buttons {
    flex-direction: column;
    gap: 4px;
  }
}
        `}
    </style>
    <div className="admin-panel">
      {renderSidebar()}
      <div className="main-content">
        {renderHeader()}
        <div className="content">
          {currentView === 'dashboard' && renderDashboard()}
          {currentView === 'users' && renderUsersTable()}
          {currentView === 'profile' && renderUserProfile()}
        </div>
      </div>
    </div>
    </>
  );
};

export default AdminPanel;