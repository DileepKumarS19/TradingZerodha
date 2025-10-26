import React from "react";
import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container mt-5">
      <div className="row">
        <h3 className="text-muted fs-5 mx-1 px-5 ">
          To create a ticket, select a relevant topic
        </h3>

        <div className="col-4 ml-5 p-5">
          <a
            className="text-muted mb-3 fs-5"
            href="#"
            style={{ textDecoration: "none" }}
          >
            <i class="fa fa-plus-circle" aria-hidden="true"></i> Account Opening
          </a>
          <div className="p-4 d-flex flex-column gap-3 ">
            <a href="#" className="text-decoration-none">
              Resident individual
            </a>
            <a href="#" className="text-decoration-none">
              Minor
            </a>
            <a href="#" className="text-decoration-none">
              Non Resident Indian (NRI)
            </a>
            <a href="#" className="text-decoration-none">
              Company, Partnership, HUF and LLP
            </a>
            <a href="#" className="text-decoration-none">
              Glossary
            </a>
          </div>
        </div>
        <div className="col-4  p-5">
          <a
            className="text-muted mb-3 fs-5 text-center"
            href="#"
            style={{ textDecoration: "none" }}
          >
            <i class="fa fa-user-o" aria-hidden="true"></i> Your Zerodha Account
          </a>
          <div
            className="p-3 d-flex flex-column gap-3 mt-1"
            style={{ textAlign: "start", alignItems: "flex-start" }}
          >
            <a href="#" className="text-decoration-none">
              Your Profile
            </a>
            <a href="#" className="text-decoration-none">
              Account modification
            </a>
            <a href="#" className="text-decoration-none">
              Client Master Report (CMR) and Depository Participant (DP)
            </a>
            <a href="#" className="text-decoration-none">
              Nomination
            </a>
            <a href="#" className="text-decoration-none">
              Transfer and conversion of securities
            </a>
          </div>
        </div>
        <div className="col-4  p-5">
          <a
            className="text-muted mb-3 fs-5 text-center"
            href="#"
            style={{ textDecoration: "none" }}
          >
            <i class="fa fa-signal" aria-hidden="true"></i> Kite
          </a>
          <div
            className="p-3 d-flex flex-column gap-3 mt-1"
            style={{ textAlign: "start", alignItems: "flex-start" }}
          >
            <a href="#" className="text-decoration-none">
              IPO
            </a>
            <a href="#" className="text-decoration-none">
              Trading FAQs
            </a>
            <a href="#" className="text-decoration-none">
              Margin Trading Facility (MTF) and Margins
            </a>
            <a href="#" className="text-decoration-none">
              Charts and orders
            </a>
            <a href="#" className="text-decoration-none">
              Alerts and Nudges
            </a>
            <a href="#" className="text-decoration-none">
              General
            </a>
          </div>
        </div>
      </div>
      <div className="row mb-5">
        <div className="col-4 ml-5 p-5">
          <a
            className="text-muted mb-3 fs-5"
            href="#"
            style={{ textDecoration: "none" }}
          >
           <i class="fa fa-credit-card-alt" aria-hidden="true"></i>  Funds
          </a>
          <div className="p-4 d-flex flex-column gap-3 ">
            <a href="#" className="text-decoration-none">
            Add money
            </a>
            <a href="#" className="text-decoration-none">
            Withdraw money
            </a>
            <a href="#" className="text-decoration-none">
            Add bank accounts
            </a>
            <a href="#" className="text-decoration-none">
            eMandates
            </a>
            
          </div>
        </div>
        <div className="col-4  p-5">
          <a
            className="text-muted mb-3 fs-5 text-center"
            href="#"
            style={{ textDecoration: "none" }}
          >
           <i class="fa fa-circle-o-notch" aria-hidden="true"></i>  Console
          </a>
          <div
            className="p-3 d-flex flex-column gap-3 mt-1"
            style={{ textAlign: "start", alignItems: "flex-start" }}
          >
            <a href="#" className="text-decoration-none">
            Portfolio
            </a>
            <a href="#" className="text-decoration-none">
            Corporate actions
            </a>
            <a href="#" className="text-decoration-none">
            Funds statement
            </a>
            <a href="#" className="text-decoration-none">
            Reports
            </a>
            <a href="#" className="text-decoration-none">
            Profile
            </a>
            <a href="#" className="text-decoration-none">
            Segments
            </a>
          </div>
        </div>
        <div className="col-4  p-5">
          <a
            className="text-muted mb-3 fs-5 text-center"
            href="#"
            style={{ textDecoration: "none" }}
          >
            <i class="fa fa-circle-o" aria-hidden="true"></i> Coin
          </a>
          <div
            className="p-3 d-flex flex-column gap-3 mt-1"
            style={{ textAlign: "start", alignItems: "flex-start" }}
          >
            <a href="#" className="text-decoration-none">
            Understanding mutual funds and Coin
            </a>
            <a href="#" className="text-decoration-none">
            Coin app
            </a>
            <a href="#" className="text-decoration-none">
            Coin web
            </a>
            <a href="#" className="text-decoration-none">
            Transactions and reports
            </a>
            <a href="#" className="text-decoration-none">
            National Pension Scheme (NPS)
            </a>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
