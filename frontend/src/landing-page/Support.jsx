import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Support() {
  const supportOptions = [
    {
      title: 'Support portal',
      desc: 'Get help with your account, trading, and technical issues.',
      link: '#',
    },
    {
      title: 'Contact us',
      desc: 'Reach out to our support team for assistance.',
      link: '#',
    },
    {
      title: 'How to file a complaint?',
      desc: 'Learn the procedure for filing complaints and grievances.',
      link: '#',
    },
    {
      title: 'Z-Connect blog',
      desc: 'Market updates, tips, and insights from our team.',
      link: '#',
    },
  ];

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1>Support</h1>
          <p className="text-muted fs-5">
            We're here to help you with your trading journey
          </p>
        </div>

        <div className="row g-4 mb-5">
          {supportOptions.map((item, index) => (
            <div key={index} className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text text-muted">{item.desc}</p>
                  <a href={item.link} className="text-primary text-decoration-none">
                    Learn more <i className="fa fa-long-arrow-right ms-1" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border rounded p-4 mb-5 bg-light">
          <h5 className="mb-3">Quick contact</h5>
          <p className="mb-2">
            <strong>Email:</strong> support@zerodha.com
          </p>
          <p className="mb-2">
            <strong>Phone:</strong> 080-4040-2020
          </p>
          <p className="mb-0 text-muted small">
            Support hours: Monday to Friday, 9 AM - 6 PM IST
          </p>
        </div>

        <div className="text-center">
          <Link to="/signup" className="btn btn-primary btn-lg px-4 me-2">
            Open an account
          </Link>
          <Link to="/login" className="btn btn-outline-primary btn-lg px-4">
            Log in
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Support;
