import React from "react";

function Hero() {
  return (
    <div className="container-fluid" style={{ backgroundColor: "#387ed1" }}>
      <div className="row ">
        <div className="col-1"></div>
        <div
          className="mx-3 col-10 mt-5"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <a
            className="fs-4 "
            href="#"
            style={{ color: "white", textDecoration: "none" }}
          >
            Support Portal
          </a>
          <a
            className="fs-4"
            href="#"
            style={{ color: "white", textDecoration: "none" }}
          >
            Track tickets
          </a>
        </div>
        <div className="col-1"></div>
        <div className="row mt-5 mb-5">
          <div className="col-1"></div>
          <div className="col-6 mx-3">
            <p className="fs-4" style={{ color: "white" }}>
              Search for an answer or browse help topics to create a<br></br> ticket
            </p>
            <input
              className="mb-2"
              style={{ width: "90%", height: "3.5rem" }}
              type="text"
              placeholder="   Eg: how do i activate F&O, why is my order getting rejected...                                      🔍︎"
            ></input>
            <div className="fs-5 text-white mb-5">
              <div className="d-flex flex-wrap gap-3"> 
                <a href="#" className="text-white text-decoration-none border-bottom fs-6">
                  Track account opening
                </a>
                <a href="#" className="text-white text-decoration-none border-bottom fs-6">
                  Track segment activation
                </a>
                <a href="#" className="text-white text-decoration-none border-bottom fs-6">
                  Intraday margins
                </a>
              </div>
              <div className="mt-2 mb-5">
                <a href="#" className="text-white text-decoration-none border-bottom mb-5 fs-6 ">
                  Kite user manual
                </a>
              </div>
            </div>
          </div>
          <div className="col-4 mt-4" style={{textAlign:"start"}}>
            <p className="fs-4" style={{ color: "white" }}>Featured</p>
            <div className="mx-4">
              <p  style={{ color: "white"}}>1.<a className="border-bottom" style={{ color: "white", textDecoration: "none" }} href="#"> MCX Crude option contract expiry - April 2025</a></p>
              <p  style={{ color: "white"}}>2.<a className="border-bottom"  style={{ color: "white", textDecoration: "none" }} href="#"> Surveillance measure on scrips - April 2025</a></p>
            </div>
          </div>
          <div className="col-1"></div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
