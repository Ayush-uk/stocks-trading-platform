import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Product() {
  const products = [
    {
      title: 'Kite',
      description: 'Our flagship trading platform with powerful yet easy to use features for charting, technical analysis, market depth and more.',
      img: '/media/kite.png',
      link: '#',
    },
    {
      title: 'Kite Connect',
      description: 'Build powerful trading and investment apps with our APIs. Supercharge your investment strategy with algorithmic trading.',
      img: '/media/kiteconnect.png',
      link: '#',
    },
    {
      title: 'Console',
      description: 'Back office for your trading. View ledger, margin, P&L, reports and more. Manage your portfolio and track performance.',
      img: '/media/console.png',
      link: '#',
    },
    {
      title: 'Coin',
      description: 'India\'s first and largest platform for direct mutual fund investments. Zero commission, no demat required.',
      img: '/media/coin.png',
      link: '#',
    },
  ];

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1>Our products</h1>
          <p className="text-muted fs-5">
            The Zerodha ecosystem for trading and investing
          </p>
        </div>

        <div className="row g-4">
          {products.map((product, index) => (
            <div key={index} className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="mb-3"
                    style={{ height: '80px', objectFit: 'contain' }}
                  />
                  <h4 className="card-title">{product.title}</h4>
                  <p className="card-text text-muted">{product.description}</p>
                  <a href={product.link} className="text-primary text-decoration-none">
                    Learn more <i className="fa fa-long-arrow-right ms-1" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/signup" className="btn btn-primary btn-lg px-4">
            Open an account
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Product;
