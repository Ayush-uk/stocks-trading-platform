import React from 'react';
import { Link } from 'react-router-dom';

function Openaccount() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Open a Zerodha account</h1>
        <p>
          Modern platform for investments. ₹0 for equity delivery & mutual funds, ₹20 for intraday and F&O trades.
        </p>
        <Link
          to="/signup"
          className="btn btn-primary fs-5 px-4 py-2">
          Sign up now
        </Link>
      </div>
    </div>
  );
}

export default Openaccount;