import React from "react";

function Signup() {
  return (
    <>
      <div class=" row mt-5 listing-card">
        <div class="col-6 mt-5 offset-3">
          <h3>signup for Zerodha</h3>
          <form
            action="http://localhost:3003/signup"
            method="POST"
            class="needs-validation"
            novalidate
          >
            <div class="mb-3 mt-3">
              <label for="username" class="form-label">
                UserName
              </label>
              <input
                name="username"
                type="text"
                class="form-control"
                required
              ></input>
              <div class="invalid-feedback ">Please enter username</div>
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">
                Email
              </label>
              <input
                name="email"
                type="email"
                class="form-control"
                required
              ></input>
              <div class="invalid-feedback ">Please enter email</div>
            </div>
            <div class="mb-3">
              <label for="password" class="form-label">
                Password
              </label>
              <input
                name="password"
                type="password"
                class="form-control"
                required
              ></input>
              <div class="invalid-feedback ">enter password</div>
            </div>
            <div>
              <button class="btn btn-success">SignUP</button>
            </div>
          </form>
          <div className="mt-2 mb-5">
            <form action="/login" method="get">
              <button class="btn btn-success">login</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
