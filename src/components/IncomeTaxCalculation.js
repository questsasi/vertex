import React from "react";
import './IncomeTaxCalculation.css';
import IncomePayDrawn from "./IncomePayDrawn";
import IncomeDeduction from "./IncomeDeduction";
import IncomeReview from "./IncomeReview";

class IncomeTaxCalculation extends React.Component {
  state = {
    currentTab: 1
  }

  changeTab = (val) => {
    if (val !== this.state.currentTab)
    this.setState({currentTab: val});
  }

  render() {
    return (
      <section className="container-fluid bg-white p-4">
        <div className="row">
          <section className="col-3">
            <ul className="list-group cursor-pointer">
              <li className={"list-group-item " + (this.state.currentTab === 1 ? 'active' : '')} onClick={() => this.changeTab(1)}>
                <div className="number-ciricle">1</div>
                <label className="cursor-pointer">Pay Drawn</label>
              </li>
              <li className={"list-group-item " + (this.state.currentTab === 2 ? 'active' : '')} onClick={() => this.changeTab(2)}>
                <div className="number-ciricle">2</div>
                <label className="cursor-pointer">Deductions</label>
              </li>
              <li className={"list-group-item " + (this.state.currentTab === 3 ? 'active' : '')} onClick={() => this.changeTab(3)}>
                <div className="number-ciricle">3</div>
                <label className="cursor-pointer">Review</label>
              </li>
            </ul>
          </section>
          <section className="col-9 it-content">
            {this.state.currentTab === 1 && <IncomePayDrawn />}
            {this.state.currentTab === 2 && <IncomeDeduction />}
            {this.state.currentTab === 3 && <IncomeReview />}
          </section>
        </div>
      </section >
    );
  }
}

export default IncomeTaxCalculation;