import Navbar from "./components/Navbar";
import Stories from "./components/Stories";
import Posts from "./components/Posts";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <div className="container-fluid mt-3">
        <div className="row justify-content-center">

          {/* Main Feed */}
          <div className="col-lg-6 col-md-8 col-sm-12">
            <Stories />
            <Posts />
          </div>

          {/* Sidebar (only desktop) */}
          <div className="col-lg-3 d-none d-lg-block">
            <Sidebar />
          </div>

        </div>
      </div>
    </>
  );
}

export default App;