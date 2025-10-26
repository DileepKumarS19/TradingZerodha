import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav class="navbar navbar-expand-lg border-bottom bg-white p-3">
      <div class="container">
        <Link class="navbar-brand" to="/">
          <img src="media/images/logo.svg" style={{width:"25%"}} className="ml-3 "></img>
        </Link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo02"
          aria-controls="navbarTogglerDemo02"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
          <form class="d-flex" role="search">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link class="nav-link active text-muted" aria-current="page" to="/signup">
                 Signup
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-muted" to="/about">
                 About
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-muted" to="/products">
                 Product
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-muted" to="/pricing">
                    Pricing
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-muted" to="/support">
                 Support
                </Link>
              </li>
              <li class="nav-item">
                <a class="nav-link active text-muted" href="#">
                    <i class="fa fa-bars" aria-hidden="true"></i>
                </a>
              </li>
              
            </ul>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
