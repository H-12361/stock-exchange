import React from 'react';

function Stat() {
    return ( <h1>
      <div className="container p-5">
        <div className="row mt-5 p-5">
            <div className="col-6 mt-5 p-5">
                <h3>Trust with confidence</h3>
                <h4>Customer-first always</h4>
                <h6>
                    That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.
                </h6>

                <h4>Do better with money</h4>
                <h6>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</h6>
            </div>
            <div className="col-6 p-5  ">
                <img src="media/images/stat.png" alt=" stat img"  style={{width:'95%'}}/>
                   <div className='fs-2 text-center p-2'>
                    <a href="" style={{textDecoration:"none" }} >Explore our product <i class="fa fa-arrow-right" aria-hidden="true"></i> </a>
                    <a href=" " style={{textDecoration:"none"}}>Try Kite <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
                </div>
            
            </div>
        </div>
      </div>

    </h1> );
}

export default Stat;