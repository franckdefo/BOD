import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashbord from './pages/Dashbord'; 
import TeacherList from './pages/teachers/teacher-list';
import ClassList from './pages/classes/class-list';
import ResultList from './pages/results/result-list';
import InfrastructureList from './pages/infrastructures/infrastructure-list';
import ContactList from './pages/contacts/contact-list';
import StudentDashboard from './pages/students/StudentDashboard';
import LoginPage from './pages/auth/login';
// import { FloatingWhatsApp } from 'react-floating-whatsapp'

const App = () => {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashbord />} />
          <Route path="/student-list" element={<StudentDashboard />} />
          <Route path="/teacher-list" element={<TeacherList />} />
          <Route path="/class-list" element={<ClassList />} />
          <Route path="/result-list" element={<ResultList />} />
          <Route path="/infrastructure-list" element={<InfrastructureList />} />
          <Route path="/contact-list" element={<ContactList />} />
        </Routes>
      </Router>

      {/* <FloatingWhatsApp 
        phoneNumber="987654321" accountName={''}      /> */}
    </div>
  );
};

export default App;
