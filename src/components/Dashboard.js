import { Link } from "react-router-dom";

function Dashboard() {

  return (
    <div className="container-fluid bg-light my-6 mt-0" id="home" >
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6 py-6 pb-0 pt-lg-0">
            <h3 className="text-primary mb-3">Did you file your</h3>
            <h1 className="display-3 mb-3">IT Return ?</h1>
            <h2 className="typed-text-output d-inline" >&nbsp;</h2>
            <div className="typed-text d-none">Web Designer, Web Developer, Front End Developer, Apps Designer, Apps Developer</div>
            <div className="d-flex align-items-center pt-5">
              <Link to="/income-tax-calculation">
                <button type="button" className="btn btn-primary py-3 px-4 me-5" alt="File Now">File Now</button>
              </Link>
              <button type="button" className="btn-play">
                <span />
              </button>
              <h5 className="ms-4 mb-0 d-none d-sm-block">Play to know more</h5>
            </div>
          </div>
          <div className="col-lg-6">
            <img className="img-fluid" src="../assets/img/profile.png" alt="profile" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard;