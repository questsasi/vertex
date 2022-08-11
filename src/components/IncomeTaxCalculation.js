import React from "react";
import './IncomeTaxCalculation.css';

class IncomeTaxCalculation extends React.Component {
  render() {
    return (
      <section className="container-fluid bg-white p-4">
        <div className="text-center">
          <h3>Pay Drawn Calculation</h3>
        </div>
        <div className="file-container">
          <div className="file-overlay" />
          <div className="file-wrapper mt-5">

            <div className="file-content">
              <div className="file-infos">
                <p className="file-icon">
                  <i className="fas fa-cloud-upload-alt fa-3x" />

                  <span className="icon-shadow" />
                </p>
                <div className="upload-text">
                  <div className="has-drag">Drag &amp; Drop your pay drawn here</div>
                  <div className="bold">OR</div>
                  <input className="file-input" id="js-file-input" type="file" />
                </div>
                <p />
              </div>
              {/* <p className="file-name" id="js-file-name">No file selected</p> */}
            </div>
          </div>
        </div>

      </section >
    );
  }
}

export default IncomeTaxCalculation;