import './App.css';
import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import BioData from "./pages/BioData";
import Course from "./pages/Course";
import IDCard from "./pages/IDCard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/biodata" element={<ProtectedRoute><BioData /></ProtectedRoute>} />
      <Route path="/course" element={<ProtectedRoute><Course /></ProtectedRoute>} />
      <Route path="/idcard" element={<ProtectedRoute><IDCard /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
