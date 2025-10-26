import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaTelegramPlane,
  FaTimes,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-top " style={{backgroundColor:"rgb( 250, 250, 250)"}}>
      <div className="container  p-3 mt-5">
        <div className="row">
          <div className="col">
            <img
              src="media/images/logo.svg"
              alt="logo-img"
              style={{ width: "50%" }}
            ></img>
            <p>
              © 2010 - 2025, Zerodha Broking Ltd.
              <br /> All rights reserved.
            </p>
            <div
              className="footer-socials"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "15px",
                marginTop: "10px",
              }}
            >
              <FaTimes size={20} />
              <FaFacebookF size={20} />
              <FaInstagram size={20} />
              <FaLinkedinIn size={20} />
              <FaYoutube size={20} />
              <FaWhatsapp size={20} />
              <FaTelegramPlane size={20} />
            </div>
          </div>
          <div className="col">
            <h5>Company</h5>
            <a href="#" className="footer-links text-muted ">
              About
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Products
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Pricing
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Referral programme
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Careers
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Zerodha.tech
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Open source
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Press & media
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Zerodha Cares (CSR)
            </a>
          </div>
          <div className="col">
            <h5>Support</h5>
            <a href="#" className="footer-links text-muted">
              Contact us
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Support portal
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Z-Connect blog
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              List of charges
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Downloads & resources
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Videos
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Market overview
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              How to file a complaint?
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Status of your complaints
            </a>
          </div>
          <div className="col">
            <h5>Account</h5>
            <a href="#" className="footer-links text-muted">
              Open an account
            </a>
            <br />
            <a href="#" className="footer-links text-muted">
              Fund transfer
            </a>
          </div>
        </div>
        <p className="mt-5 footer-text text-muted ">
          Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
          no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
          Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading
          through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001 – SEBI
          Registration no.: INZ000038238 Registered Address: Zerodha Broking
          Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public
          School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For
          any complaints pertaining to securities broking please write to{" "}
          <a href="#" className="footer-links">
            complaints@zerodha.com
          </a>
          , for DP related to{" "}
          <a href="#" className="footer-links">
            dp@zerodha.com
          </a>
          . Please ensure you carefully read the Risk Disclosure Document as
          prescribed by SEBI | ICF
        </p>
        <p className="footer-text text-muted">
          Procedure to file a complaint on{" "}
          <a href="#" className="footer-links">
            SEBI SCORES
          </a>
          : Register on SCORES portal. Mandatory details for filing complaints
          on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
          Effective Communication, Speedy redressal of the grievances
        </p>
        <div className="footer-text text-muted">
          <a className="footer-links" href="#">
            Smart Online Dispute Resolution |
          </a>

          <a className="footer-links" href="#">
            Grievances Redressal Mechanism
          </a>
        </div>
        <p className="footer-text text-muted">
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p className="footer-text text-muted">
          Attention investors: 1) Stock brokers can accept securities as margins
          from clients only by way of pledge in the depository system w.e.f
          September 01, 2020. 2) Update your e-mail and phone number with your
          stock broker / depository participant and receive OTP directly from
          depository on your e-mail and/or mobile number to create pledge. 3)
          Check your securities / MF / bonds in the consolidated account
          statement issued by NSDL/CDSL every month.
        </p>
        <p className="footer-text text-muted">
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers. Receive information of your
          transactions directly from Exchange on your mobile/email at the end of
          the day. Issued in the interest of investors. KYC is one time exercise
          while dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of Zerodha and offering such services,{" "}
          <a className="footer-links" href="#">
            please create a ticket here.
          </a>
        </p>
        <div className="mx-5">
          <a className="footer-links p-2 text-muted " href="#">
            NSE{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            BSE{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            MCX{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            Terms & conditions{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            Policies & procedures{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            Privacy policy{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            Disclosure{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            For investor's
          </a>
          <a className="footer-links p-2 text-muted" href="#">
            attention{" "}
          </a>
          <a className="footer-links p-2 text-muted" href="#"></a>
          <a className="footer-links p-2 text-muted" href="#">
            Investor charter
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
