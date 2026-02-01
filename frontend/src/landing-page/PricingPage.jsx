import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function PricingPage() {
  const pricingPlans = [
    {
      title: 'Equity delivery',
      price: '₹0',
      desc: 'Free equity delivery and direct mutual funds',
      features: ['No brokerage', 'All segments', 'Unlimited trades'],
    },
    {
      title: 'Intraday & F&O',
      price: '₹20',
      desc: 'Flat ₹20 per executed order',
      features: ['Futures & options', 'Intraday trades', 'Commodity & currency'],
    },
  ];

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1>Unbeatable pricing</h1>
          <p className="text-muted fs-5">
            We pioneered discount broking in India. Flat fees and no hidden charges.
          </p>
        </div>

        <div className="row g-4 justify-content-center mb-5">
          {pricingPlans.map((plan, index) => (
            <div key={index} className="col-md-5">
              <div className="card h-100 border shadow-sm">
                <div className="card-body p-4 text-center">
                  <h3 className="text-primary mb-2">{plan.price}</h3>
                  <h5 className="card-title">{plan.title}</h5>
                  <p className="card-text text-muted">{plan.desc}</p>
                  <ul className="list-unstyled text-start">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="mb-2">
                        <i className="fa fa-check text-success me-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mb-5">
          <div className="col-12">
            <h4 className="mb-3">Other charges</h4>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Charge type</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Account opening</td>
                    <td>₹0</td>
                  </tr>
                  <tr>
                    <td>Annual maintenance</td>
                    <td>₹0</td>
                  </tr>
                  <tr>
                    <td>Demat AMC</td>
                    <td>₹0 (with 1 trade/year)</td>
                  </tr>
                  <tr>
                    <td>IPO</td>
                    <td>₹0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link to="/signup" className="btn btn-primary btn-lg px-4">
            Open an account
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default PricingPage;
