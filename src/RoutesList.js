import { Routes, Route } from "react-router-dom";
import { About } from "./components/common/About";
import { Contact } from "./components/common/Contact";
import Disclaimer from "./components/common/Disclaimer";
import PrivacyPolicy from "./components/common/PrivacyPolicy";
import TermsAndConditions from "./components/common/TermsAndConditions";
import Login from "./components/common/Login";
import SignUp from "./components/common/SignUp";
import Dashboard from "./components/Dashboard";
import IncomeTaxCalculation from "./components/IncomeTaxCalculation";
import IncomeReview from "./components/IncomeReview";
import IncomeDeduction from "./components/IncomeDeduction";

function RoutesList() {

  return (
    <Routes>
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="disclaimer" element={<Disclaimer />} />
      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms-and-conditions" element={<TermsAndConditions />} />
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<SignUp />} />
      <Route path="income-tax-calculation" element={<IncomeTaxCalculation />} />
      <Route path="income-deduction" element={<IncomeDeduction />} />
      <Route path="income-review" element={<IncomeReview />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="" element={<Dashboard />} />
    </Routes>
  );
}

export default RoutesList;