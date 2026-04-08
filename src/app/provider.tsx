"use client";

import { Container } from "react-bootstrap";
import { ToastContainer } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Container className="d-flex flex-column min-vh-100">
      {children}
      <ToastContainer
        position="top-center"
        autoClose={1000}
        pauseOnHover
        theme="light"
      />
    </Container>
  );
}