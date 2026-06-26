import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import Interviewer from "./pages/interviewer";
import ProtectedRoute from "./components/ProtectedRoute";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
  
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard/> </ProtectedRoute>} />

        <Route path="/interviewer" element={<Interviewer />} />

        <Route path="/resume" element={<ProtectedRoute> <ResumeAnalyzer/> </ProtectedRoute>} />

        <Route path="/resume" element={<ProtectedRoute><ResumeAnalyzer/></ProtectedRoute>} />
        
      </Routes>

    </BrowserRouter>

  );
}


export default App;