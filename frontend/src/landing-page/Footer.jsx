import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="container border-top mt-5">
      <div className="row mt-5">
        <div className="col mt-2">
          <Link to="/">
            <img style={{ width: "50%" }} src="/media/logo.svg" alt="logo" />
          </Link>
          <p>© 2010 - 2025, Zerodha <br/> Ltd.

All rights reserved.</p>
        </div>
        <div className="col">
          <p>Account</p>
          <br />
          <Link to="/signup">Open demat account</Link>
          <br />
          <a href="">Minor demat account</a> <br />
          <a href="">Commodit </a> <br />
          <a href="">NRI demat account </a> <br />
          <a href="">Dematerialisatio</a> <br />
          <a href="">Fund transfer</a> <br />
          <a href="">MTF </a> <br />
          <a href="">Referral program</a> <br />
        </div>
        <div className="col">
          <p>Support</p>
          <br />
          <Link to="/support">Contact us</Link>
          <br />
          <Link to="/support">Support portal</Link>
          <br />
          <a href="">How to file a complaint?</a>
          <br />
          <a href="">Status of your complaints</a>
          <br />
          <a href="">Bulletin</a>
          <br />
          <a href="">Z-Connect blog</a>
          <br />
        </div>
        <div className="col">
          <p>Quick links</p>
          <br />
          <Link to="/pricing">Upcoming IPOs</Link>
          <br />
          <Link to="/pricing">Brokerage charges</Link>
          <br />
          <a href="">Market holidays</a>
          <br />
          <a href="">Economic calendar</a>
          <br />
          <a href="">Markets</a>
          <br />
          <a href="">Sectors</a>
          <br />
        </div>
      </div>
      <div className=" mt-5 fs-30 text-small text-muted">
       <p> Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

<p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

<p>Smart Online Dispute Resolution | Grievances Redressal Mechanism

Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

<p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

<p>India's largest broker based on networth as per NSE. NSE broker factsheet</p>

<p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>

<p>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>
      </div>
    </div>
  );
}

export default Footer;
