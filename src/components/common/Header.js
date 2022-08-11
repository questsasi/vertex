import React from "react";
import { Link } from "react-router-dom";

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showNav: false,
      classes: "collapse navbar-collapse justify-content-between py-4 py-lg-0"
    };
  }

  toggleNav() {
    this.setState({
      showNav: !this.state.showNav,
      classes: this.state.showNav ? 'collapse navbar-collapse justify-content-between py-4 py-lg-0' : 'collapse navbar-collapse justify-content-between py-4 py-lg-0  show'
    })
  }

  render() {
    return (
      <nav className="navbar navbar-expand-lg bg-white navbar-light fixed-top shadow py-lg-0 px-4 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
        <Link to="/" className="navbar-brand d-block d-lg-none">
          <img src="../../../logo.png" alt="Logo" width={35} />
          <h1 className="text-primary fw-bold m-0">Vertex</h1>
        </Link>
        <button type="button" className="navbar-toggler" onClick={() => this.toggleNav()}>
          <span className="navbar-toggler-icon" />
        </button>
        <div className={this.state.classes} id="navbarCollapse">
          <div className="navbar-nav ms-auto py-0">
            <Link to="/" className="navbar-brand py-3 px-4 mx-3 d-none d-lg-block">
              <h1 className="text-primary fw-bold m-0 d-flex align-items-center">
                <img src="../../../logo.png" alt="Logo" width={35} className="mx-2"/>
                Vertex
              </h1>
            </Link>
          </div>
          <div className="navbar-nav me-auto py-0" onClick={() => this.toggleNav()}>
            <Link to="income-tax-calculation" className="nav-item nav-link">Income Tax Calculation</Link>
            <Link to="signup" className="nav-item nav-link">Sign Up</Link>
            <Link to="login" className="nav-item nav-link">Login</Link>
          </div>
        </div>
      </nav>
    );
  }
}

export default Header;
