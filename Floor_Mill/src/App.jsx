// src/App.jsx
// import React from "react";
import PropTypes from "prop-types";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import Nav from "./components/Nav";
import Home from "./components/Home";
import AdminLogin from "./components/login/AdminLogin";
import AdminLayout from "./components/login/AdminDashboard";
import GalleryAdmin from "./components/login/GallaryAdmin";
import MachinesAdmin from "./components/login/MachinesAdmin";
import SeedsAdmin from "./components/login/SeedsAdmin";
import GrindServicesAdmin from "./components/login/servicesAdmin";

function RequireAuth({ children }) {
  const isAuthed = localStorage.getItem("adminAuth") === "true";
  return isAuthed ? children : <Navigate to="/admin" replace />;
}

RequireAuth.propTypes = {
  children: PropTypes.node.isRequired,
};

function App() {
  return (
    <Router>
      <Box>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <RequireAuth>
                <AdminLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Navigate to="gallery" replace />} />
            <Route path="gallery" element={<GalleryAdmin />} />
            <Route path="machines" element={<MachinesAdmin />} />
            <Route path="seeds" element={<SeedsAdmin />} />
            <Route path="services" element={<GrindServicesAdmin />} />
          </Route>
        </Routes>
      </Box>
    </Router>
  );
}

export default App;