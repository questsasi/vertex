import { Link } from "react-router-dom";

function Footer() {

  function scrollTop() {
    window.scroll(0,0);
  }

  return (
    <div className="mx-auto">
      <div>
        {/* Copyright Start */}
        <div className="container-fluid bg-dark text-white py-4">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                &copy;
                <Link to="/" className="border-bottom text-secondary" alt="Vertex Home">Vertex</Link>, All Right Reserved.
              </div>
              <div className="col-md-6 text-center text-md-end footer-link">
               <Link to="privacy-policy">Privacy Policy</Link>
               &nbsp; | &nbsp;
               <Link to="terms-and-conditions">Terms and Conditions</Link>
               &nbsp; | &nbsp;
               <Link to="disclaimer">Disclaimer</Link>
               &nbsp; | &nbsp;
               <Link to="about">About</Link>
               &nbsp; | &nbsp;
               <Link to="contact">Contact</Link>
              </div>
            </div>
          </div>
        </div>
        {/* Copyright End */}

        {/* Back to Top */}
        <button className="btn  btn-square back-to-top" onClick={scrollTop}><i className="bi bi-arrow-up" /></button>
      </div>
    </div>
  )
}

export default Footer;