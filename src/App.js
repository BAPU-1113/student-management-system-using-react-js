import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import Login from "./components/Login";
import PrivateRoute from "./components/PrivateRoute";
import { loadAuthFromStorage } from "./redux/actions/authActions";

function App() {
  const dispatch = useDispatch();

  // Rehydrate auth session (if any) when the app first loads
  useEffect(() => {
    dispatch(loadAuthFromStorage());
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <div className="container-fluid px-0">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<StudentList />} />
          <Route
            path="/add"
            element={
              <PrivateRoute>
                <StudentForm />
              </PrivateRoute>
            }
          />
          <Route
            path="*"
            element={
              <div className="container mt-5 text-center">
                <h3>404 - Page Not Found</h3>
              </div>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
