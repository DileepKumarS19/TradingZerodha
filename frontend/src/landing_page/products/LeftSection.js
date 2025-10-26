import React from "react";
import { Link } from "react-router-dom";

function LeftSection({
  imageURL,
  productHeading,
  productDescription,
  tryDemo,
  learnMore,
  playStore,
  appStore,
}) {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col-5 p-3">
          <img className="p-3" src={imageURL} alt=""></img>
        </div>
        <div className="col-2"></div>
        <div className="col-5 p-5 ">
          <h1 className="mt-5 fs-1 text-muted">{productHeading}</h1>
          <p className="mt-2 text-muted">{productDescription}</p>
          <div className="mb-4">
            {tryDemo && (
              <a href={tryDemo} style={{ textDecoration: "none" }}>
                Try Demo <i class="fa fa-arrow-right" aria-hidden="true"></i>
              </a>
            )}

            {learnMore && (
              <a
                href={learnMore}
                style={{ textDecoration: "none" }}
                className="mx-5"
              >
                Learn More <i class="fa fa-arrow-right" aria-hidden="true"></i>
              </a>
            )}
          </div>
          <div>
            <Link to={playStore}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="playsore-img"
              ></img>
            </Link>
            <Link to={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="appstore-img"
                className="mx-3"
              ></img>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
