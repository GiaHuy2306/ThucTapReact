import { BrowserRouter, Routes, Route} from "react-router-dom";

import Overview from "./views/Overview";
import Scores from "./views/Scores";
import Attendance from "./views/Attendance";
import Submission from "./views/Submission";

import Article from "./article/Article";

import ManagerStudent from "./admin/ManagerStudent/ManagerStudent";
import ManagerTeacher from "./admin/ManagerTeacher/ManagerTeacher";
import Dashboard from "./admin/DashboardStudent/DashboardManager";
import StudentDetail from "./admin/ManagerStudent/StudentDetail";

import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        newestOnTop
        closeOnClick
        pauseOnHover
      />

      <Routes>
        {/* Layout có Sidebar */}
        <Route path="/overview"element={<Overview/>}/>
        <Route path="/scores"element={<Scores/>}/>
        <Route path="/attendance"element={<Attendance/>}/>
        <Route path="/submission"element={<Submission/>}/>

        {/* Article */}
        <Route path="/article" element={<Article />} />

        {/* Admin */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<ManagerStudent />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/teachers" element={<ManagerTeacher />} />

      </Routes>
    </BrowserRouter>
  );
}
