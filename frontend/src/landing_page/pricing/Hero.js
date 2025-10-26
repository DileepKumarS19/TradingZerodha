import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row text-center mt-5 mb-5">
        <h1 className="mt-5">Charges</h1>
        <h4
          className="text-muted mt-2 fs-4 mb-5 "
          style={{ fontWeight: "16px" }}
        >
          List of all charges and taxes
        </h4>
      </div>
      <div className="row p-4 mt-5">
        <div className="col-1 mt-5"></div>
        <div className="col-3 mt-5">
          <img
            src="media/images/pricingEquity.svg"
            style={{ width: "80%" }}
          ></img>
          <h2 className="mb-3 mt-1">Free equity delivery</h2>
          <p>
            All equity delivery investments <br></br>(NSE, BSE), are absolutely
            free — ₹ 0 brokerage.
          </p>
        </div>
        <div className="col-4 mt-5">
          <img
            className="mx-5"
            src="media/images/other-trades.svg"
            style={{ width: "60%" }}
          ></img>
          <h2 className="mb-3">Intraday and F&O trades</h2>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-3 mt-5 mt-1">
          <img src="media/images/pricing0.svg" style={{ width: "80%" }}></img>
          <h2 className="mb-3">Free direct MF</h2>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
        <div className="col-1 mt-5"></div>
      </div>
    </div>
  );
}

export default Hero;
