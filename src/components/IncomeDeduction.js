import React from "react";

class IncomeDeduction extends React.Component {

  state = {
    regime: 'old'
  };

  render() {
    return (
      <section className="container bg-white p-4">
        <div className="text-center pb-3">
          <h3>Income deduction</h3>
          <h6>Add deductions which are not mentioned in payslip</h6>
        </div>
        <section>
          <form className="form-center">
            <div class="form-check form-check-inline">
              <input class="form-check-input" type="radio" name="regime" id="old_regieme" value={"old"} checked={this.state.regime}/>
              <label class="form-check-label" for="old_regieme">Old Regime</label>
            </div>
            <div class="form-check form-check-inline">
              <input class="form-check-input" type="radio" name="regime" id="new_regieme" value={"new"} checked={this.state.regime}/>
              <label class="form-check-label" for="new_regieme">New Regime</label>
            </div>
          </form>
          {/*
          HRA - Section 10 (13 A)
          Do you want to deduct HRA from your total income
          a). Monthly Rent Paid X 12
          Note: Landlord PAN number is required when rent paid exceeds 1Lack.

          Housing Loan
          (Other Than HBD deducted in your salary)
          Interest
          Principal

          Are you physically challenged ?
            40-79%
            80% and above

          Any medical expenses made for medical treatment etc., & deposit made for maintain area of Handicapped depandent
          O/s 80DD

          Professional tax
          (If not deducted in salary)

          // 80C Deductions

          // Total deduction under new section 80C

          Medical Insurance Premium Paid

          Donations made under section (80G)


        */}
        </section>
      </section>
    );
  }
}

export default IncomeDeduction;