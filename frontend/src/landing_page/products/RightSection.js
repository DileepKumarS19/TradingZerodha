import React from "react";

function RightSection({
  imageURL,
  productHeading,
  productDescription,
  kiteConnect,
  learnMore,
}) {
  return (
    <div className="container pl-5 pr-5">
      <div className="row">
        <div className="col-5 p-5 m-5 my-5 text-muted">
          <h1 className="pl-5 mt-5">{productHeading}</h1>
          <p  className="pl-5 mt-4 mb-3">{productDescription}</p>
          <div className="pl-5">
            {learnMore && (
              <a href={learnMore} style={{textDecoration:"none"}} >
                Learn More <i class="fa fa-arrow-right" aria-hidden="true"></i>
              </a>
            )}
            {kiteConnect && (
              <a href={kiteConnect} style={{textDecoration:"none"}}>
                Kite Connect <i class="fa fa-arrow-right" aria-hidden="true"></i>
              </a>
            )}
          </div>
        </div>
        
        <div className="col-5 pr-5">
          <img src={imageURL} alt='imgage'></img>
        </div>
        <div className="col-2 mx-5"></div>
      </div>
    </div>
  );
}

export default RightSection;
