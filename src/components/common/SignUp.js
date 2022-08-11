import React from "react"

class SignUp extends React.Component {

  render() {
    return (
      <form className="form-center">
        <h3 className="text-center">Sign Up</h3>
        <div className="mb-3">
          <label htmlFor="first-name">First Name</label>
          <input
            type="email"
            id="first-name"
            className="form-control"
            placeholder="Enter First Name"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="email"
            id="last-name"
            className="form-control"
            placeholder="Enter Last Name"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            className="form-control"
            placeholder="Enter Email"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="phone-number">Phone Number</label>
          <input
            type="number"
            id="phone-number"
            className="form-control"
            placeholder="Enter Phone Number"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            className="form-control"
            placeholder="Enter Password"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="retype-password">Re-type Password</label>
          <input
            type="password"
            id="retype-password"
            className="form-control"
            placeholder="Enter Password Again"
          />
        </div>
        <div className="d-grid mb-3">
          <button type="submit" className="btn btn-primary">
            Sign Up
          </button>
        </div>
        <p className="forgot-password text-right">
          Already registered <a href="/sign-in">login?</a>
        </p>
      </form>

    );
  }
}

export default SignUp;