//import Link from react router dom
import { Link } from "react-router-dom";

//import routes
import AppRoutes from './routes/index.jsx';

export default function App() {
  console.log("Celyn lagi bantuin render App.jsx nih! Sayang semangat ya!");

  return (
    <>
      <div>
        <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
          <div className="container">
            <Link to="/" className="navbar-brand">HOME</Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link to="/posts" className="nav-link active" aria-current="page">POSTS</Link>
                </li>
              </ul>
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0" role="search">
                <a
                  href="https://youtu.be/UF96wTeyGfk?si=hzoSTFHIVx5z6Mv2"
                  target="_blank"
                  className="btn btn-success"
                >tap this</a>
              </ul>
            </div>
          </div>
        </nav>
      </div>

      <AppRoutes />

    </>
  )

}
