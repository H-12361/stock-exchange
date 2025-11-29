import React from 'react';
function Education() {
    return ( 
    <div className="containe">
        <div className="row">
            <div className="col-6 text-center mb-5">
                <img src="media/images/index-education.svg" alt="images" style={{width:'75%'}} />
            </div>
            <div className='col-6 p-5 mt-4'>
                <h1>Free and open market education</h1>
                <p >Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.<br />
                <a href="">varsity <i class="fa fa-arrow-right" aria-hidden="true"></i> </a> 
                   
                 </p>
                 <p > 
                    TradingQ&A, the most active trading and investment community in India for all your market related queries.<br/>

                    <a href="">TradingQ&A <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
                 </p>

                
            </div>
        </div>
    </div>
    );
}

export default Education ;