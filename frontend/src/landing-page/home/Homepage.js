import React from 'react';
import Navbar from '../Navbar';
import Herosection from './Herosection';
import Award from './Award';
import Stat from './Stat';
import Pricing from './Pricing';
import Education from './Education';
import Openaccount from '../Openaccount';
import Footer from '../Footer'
import Notfoud from './Notfound';
function Homepage() {
    return ( 
        <><Herosection />
        <Award/>
        <Stat/>
        <Pricing/>
        <Education/>
        <Openaccount/>
     </>
     );
}export default Homepage;