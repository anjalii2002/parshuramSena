// import React, { useContext ,useState} from 'react';
// import { Navigate } from 'react-router-dom';
// import { AuthContext } from './AuthContext';

// const ProtectedRoute = ({ children }) => {
//       const [language, setLanguage] = useState("hindi");
    
//   const { isAuthenticated, loading } = useContext(AuthContext);
//   if (loading) return <div>{language === 'hindi' ? 'Loading...' : 'Loading...'}</div>;
//   return isAuthenticated ? children : <Navigate to="/signin" />;
// };

// export default ProtectedRoute;

// ProtectedRoute.js
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAdmin } = useContext(AuthContext);

  if (!isAdmin) {
    return <Navigate to="/signin" />; // redirect if not logged in
  }

  return children;
};

export default ProtectedRoute;
