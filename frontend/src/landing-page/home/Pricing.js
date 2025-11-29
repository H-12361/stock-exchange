function Pricing() {
  return (
    <h1>
      <div className="container p-3 mt-2">
        <dir className="row">
          <div className="col-4 text-center">
            <h4 className="mb-3 ">Unbeatable Pricing</h4>
            <h6>
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
              <a href="" style={{ textDecoration: "none" }}>
                {" "}
                See Pricing <i class="fa fa-arrow-right" aria-hidden="true"></i>
              </a>
            </h6>
          </div>
          <div className="col-2"></div>
          <div className="col-4">
            <div className="row text-center">
              <div className="col border mb-3 ">
                <h1 className="mt-3">
                  <i class="fa fa-inr" aria-hidden="true"></i>0
                </h1>
                <h6 >Free equity delivery and direct mutual funds</h6>
              </div>
              <div className="col border mb-3 ">
                <h1  className="mt-3">
                  <i class="fa fa-inr" aria-hidden="true"></i>0
                </h1>
                <h6 >Free equity delivery and direct mutual funds</h6>
              </div>
            </div>
          </div>
        </dir>
      </div>
    </h1>
  );
}

export default Pricing;
