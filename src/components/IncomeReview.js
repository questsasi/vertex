import React from "react";
import './IncomeReview.css';

class IncomeReview extends React.Component {

  dataList = {
    "name": "Santhosh",
    "joiningDate": "31-may-2022",
    "retirementDate": "31-may-2082",
    "pan": "ACIP2323C",
    "aadharNo": 1234123412341234,
    "mobile": 9876543210,
    "data": [{
      "category": "Salary Arrears",
      "dues": [{
        "subCategory": "Duty Per Year",
        "mar": "",
        "dec": 110
      }],
      "detections": [{
        "subCategory": "Duty Per Year",
        "mar": "",
        "dec": 110
      }]
    }]
  }

  render() {
    return (
      <section className="container bg-white p-4">
        <section className="text-center">
          <h3>Income Tax Calculation Statement</h3>
          <h6>For the financial year 2021-2022 and the assessment year 2022-2023</h6>
          <h6>(Old Regime Citizen Tax Form)</h6>
        </section>
        <section className="container name-wrapper py-3">
          <div className="row mb-2">
            <div className="col-4">Name:</div>
            <div className="col-6 border-bottom-dashed">{this.dataList.name}</div>
          </div>
          <div className="row mb-2">
            <div className="col-4">Designation:</div>
            <div className="col-6 border-bottom-dashed">{this.dataList.designation ? this.dataList.designation : '-'}</div>
          </div>
          <div className="row mb-2">
            <div className="col-4">Office/School:</div>
            <div className="col-6 border-bottom-dashed">{this.dataList.office ? this.dataList.office : '-'}</div>
          </div>
          <div className="row mb-2">
            <div className="col-4">PAN:</div>
            <div className="col-6 border-bottom-dashed">{this.dataList.pan}</div>
          </div>
          <div className="row mb-2">
            <div className="col-4">AADHAR:</div>
            <div className="col-6 border-bottom-dashed">{this.dataList.aadharNo}</div>
          </div>
        </section>
        <table className="container name-wrapper py-3 table table-striped table-hover table-bordered">
          <thead>
            <tr>
              <td>S.No.</td>
              <td>Details</td>
              <td>Add (A)</td>
              <td>Less (B)</td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td className="d-flex justify-content-between">
                <div>GROSS TOTAL INCOME: (Including All Allowlence)</div>
                <div>₹:</div>
              </td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td>2</td>
              <td className="d-flex justify-content-between">
                <div>Other source of (Such as interest, divident, etc..)</div>
                <div>₹:</div>
              </td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td>3</td>
              <td className="d-flex justify-content-between">
                <div>Less deduction U/S 10 (13 A) H.R.A</div>
                <div>₹:</div>
              </td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td className="d-flex justify-content-between">
                <div>(a) Actual rent paid</div>
                <div>₹:</div>
              </td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </section>
    );
  }
}

export default IncomeReview;