import React from "react";
import { Link } from "react-router-dom";

function Team() {
  return (
    <div className="container mb-5">
      <div className="row ">
        <div className="col-2"></div>
        <div className="col-4 text-center mt-5">
          <img
            className="mt-5"
            src="media/images/nithinKamath.jpg"
            alt="nithin-img"
            style={{ borderRadius: "50%", width: "70%" }}
          ></img>
          <h3 className="mt-3 p-3 fs-4 text-muted">Nithin Kamath</h3>
          <p className="text-muted">Founder, CEO</p>
        </div>
        <div className="col-4 p-2">
          <h1 className="mb-5">People</h1>
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <Link to="/" style={{ textDecoration: "none" }}>
              Homepage
            </Link>{" "}
            /{" "}
            <Link to="#" style={{ textDecoration: "none" }}>
              TradingQnA
            </Link>{" "}
            /{" "}
            <Link to="#" style={{ textDecoration: "none" }}>
              Twitter
            </Link>
          </p>
        </div>
        <div className="col-2"></div>
      </div>
    </div>
  );
}

export default Team;
