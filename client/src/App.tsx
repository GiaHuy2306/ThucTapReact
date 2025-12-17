import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Overview from "./views/Overview";
import Scores from "./views/Scores";
import Attendance from "./views/Attendance";
import Submission from "./views/Submission";
import Article from "./article/Article";

function App() {
  return (
    <Routes>
      <Route
        path="/*"
        element={
          <div className="app">
            <Sidebar />
            <main className="main">
              <Routes>
                <Route index element={<Navigate to="overview" replace />} />
                <Route path="overview" element={<Overview />} />
                <Route path="scores" element={<Scores />} />
                <Route path="attendance" element={<Attendance />} />
                <Route path="submission" element={<Submission />} />
              </Routes>
            </main>
          </div>
        }
      />

      <Route path="/article" element={<Article />} />

      <Route path="*" element={<Navigate to="/overview" replace />} />
    </Routes>
  );
}

export default App;
