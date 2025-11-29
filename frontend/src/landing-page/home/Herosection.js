import React from 'react';

function Herosection() {
    return (
      <div className="container p-4">
        <div className='row text-center'>
            <img src="media/images/hero-landing.png" alt="hero images" className='p-5' />
        
        <h1 className='mt-5'>Invest in everything</h1>
        <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button className='p3 btn  btn-primary fs-5' style={ {width:"15%", margin :"0 auto "}}>Sign up for free</button>
      </div>
    </div>

     );
}

export default Herosection;