// import Dashboard from "./dashboard/Dashboard";
// import HomePage from "./homePage/HomePage";
import Article from "./article/Article";
import { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Overview from "./views/Overview";
import Scores from "./views/Scores";
import Attendance from "./views/Attendance";
import Submission from "./views/Submission";

type PageId = "overview" | "scores" | "attendance" | "submission";

function App() {
  const [activePage, setActivePage] = useState<PageId>("overview");

  const page = useMemo(() => {
    switch (activePage) {
      case "scores":
        return <Scores />;
      case "attendance":
        return <Attendance />;
      case "submission":
        return <Submission />;
      case "overview":
      default:
        return <Overview />;
    }
  }, [activePage]);
  return (
    <div>
      {/* <Dashboard /> */}
      {/* <HomePage /> */}
      {/* <Article /> */}
      <div className="app">
      <Sidebar activePage={activePage} onChangePage={setActivePage} />
      <main className="main">{page}</main>
    </div>
    </div>);
}

export default App;
