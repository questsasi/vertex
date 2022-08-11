import React from "react";
import { Link } from "react-router-dom";

class Login extends React.Component {

  render() {
    return (
      <form className="form-center">
        <h3 className="text-center">Login</h3>
        <div className="mb-3">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            className="form-control"
            placeholder="Enter email"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            className="form-control"
            placeholder="Enter password"
          />
        </div>
        <div className="d-grid">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
        <p className="forgot-password text-right mt-2">
          <Link to="/">Forgot password?</Link>
        </p>
      </form>
    );
  }
}

export default Login;