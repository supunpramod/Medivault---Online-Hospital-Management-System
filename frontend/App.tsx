
// import React, { useState, useEffect } from 'react';
// import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { User } from './types';
// import Layout from './components/Layout';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import Reports from './pages/Reports';
// import AIAssistant from './pages/AIAssistant';
// import AppointmentForm from './pages/Appointmentpage';
// import AppointmentList from './components/AppointmentList'
// import Landingpage from './pages/Landingpage';

// const App: React.FC = () => {
//   const [user, setUser] = useState<User | null>(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem('medivault_user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//   }, []);

//   const handleLogin = (u: User) => {
//     setUser(u);
//     localStorage.setItem('medivault_user', JSON.stringify(u));
//   };

//   const handleLogout = () => {
//     setUser(null);
//     localStorage.removeItem('medivault_user');
//   };

//   if (!user) {
//     return <Login onLogin={handleLogin} />;
//   }

//   return (
//     <HashRouter>
//       <Layout user={user} onLogout={handleLogout}>
//         <Routes>
//           <Route path="/dashboard" element={<Dashboard user={user} />} />
//           <Route path="/reports" element={<Reports />} />
//           <Route path="/ai-assistant" element={<AIAssistant />} />
//           <Route path="/appointments" element={
            
//             <AppointmentForm />
//           } />



//           <Route path='/AppointmentList' element={<AppointmentList />} />
//           <Route path="/" element={<Navigate to="/dashboard" replace />} />
//           <Route path="*" element={<Navigate to="/dashboard" replace />} />
          
//         </Routes>
//       </Layout>
//       <Route path="/landingpage" element={<Landingpage />} />
//     </HashRouter>
//   );
// };

// export default App;


// import React, { useState, useEffect } from 'react';
// import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { User } from './types';
// import Layout from './components/Layout';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import Reports from './pages/Reports';
// import AIAssistant from './pages/AIAssistant';
// import AppointmentForm from './pages/Appointmentpage';
// import AppointmentList from './components/AppointmentList';
// import Landingpage from './pages/Landingpage';
// import AboutPage from './pages/AboutPage';
// import ServicesPage from './pages/ServicesPage';
// import DoctorsPage from './pages/DoctorsPage';
// import ContactPage from './pages/ContactPage';

// const App: React.FC = () => {
//   const [user, setUser] = useState<User | null>(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem('medivault_user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//   }, []);

//   const handleLogin = (u: User) => {
//     setUser(u);
//     localStorage.setItem('medivault_user', JSON.stringify(u));
//   };

//   const handleLogout = () => {
//     setUser(null);
//     localStorage.removeItem('medivault_user');
//   };

//   return (
//     <HashRouter>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/landingpage" element={<Landingpage />} />
//         <Route path="/login" element={<Login onLogin={handleLogin} />} />
//          <Route path="/about" element={< AboutPage/>} />
//         <Route path="/services" element={<ServicesPage />} />
//         <Route path="/doctors" element={< DoctorsPage/>} />
//         <Route path="/contact" element={<ContactPage/>} />

//         {/* Protected routes */}
//         <Route
//           path="/*"
//           element={
//             user ? (
//               <Layout user={user} onLogout={handleLogout}>
//                 <Routes>
//                   <Route path="dashboard" element={<Dashboard user={user} />} />
//                   <Route path="reports" element={<Reports />} />
//                   <Route path="ai-assistant" element={<AIAssistant />} />
//                   <Route path="appointments" element={<AppointmentForm />} />
//                   <Route path="AppointmentList" element={<AppointmentList />} />
//                   <Route path="/" element={<Navigate to="dashboard" replace />} />
//                   <Route path="*" element={<Navigate to="dashboard" replace />} />
//                 </Routes>
//               </Layout>
//             ) : (
//               <Navigate to="/login" replace />
//             )
//           }
//         />
//       </Routes>
//     </HashRouter>
//   );
// };

// export default App;

// App.tsx - Alternative version
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User } from './types';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import AIAssistant from './pages/AIAssistant';
import AppointmentForm from './pages/Appointmentpage';
import AppointmentList from './components/AppointmentList';
import Landingpage from './pages/Landingpage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import DoctorsPage from './pages/DoctorsPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('medivault_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('medivault_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('medivault_user');
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<Landingpage />} />
        
        {/* Other Public Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        {/* Login Page */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        
        Protected Routes - Only accessible when logged in
        <Route
  path="/dashboard"
  element={
    user ? (
      <Layout user={user} onLogout={handleLogout}>
        <Dashboard user={user} />
      </Layout>
    ) : (
      <Navigate to="/login" replace />
    )
  }
/>

        
        
        <Route
          path="/reports"
          element={
            user ? (
              <Layout user={user} onLogout={handleLogout}>
                <Reports />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        
        <Route
          path="/ai-assistant"
          element={
            user ? (
              <Layout user={user} onLogout={handleLogout}>
                <AIAssistant />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        
        <Route
          path="/appointments"
          element={
            user ? (
              <Layout user={user} onLogout={handleLogout}>
                <AppointmentForm />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        
        <Route
          path="/appointment-list"
          element={
            user ? (
              <Layout user={user} onLogout={handleLogout}>
                <AppointmentList />
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        
        {/* Redirect to landing page for unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;