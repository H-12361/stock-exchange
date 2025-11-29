  import React from 'react';
  import { Link } from 'react-router-dom';
  function Navbar() {
      return ( <h1>
    
              <nav class="navbar navbar-expand-lg bg-body-tertiary" style={{backgroundColor:"#FFF"}}>
    <div class="container  p-2">
      <Link class="navbar-brand" to="/">
          <img src="media/images/logo.svg" alt="" style={{width:'30%'}}/>
      </Link>
      <div class="collapse navbar-collapse" >
    
      
      <ul class="navbar-nav p-1 fs-4 ">
          <li class="nav-item ">
            <Link class="nav-link active"  to="/Signup">Signup</Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link  active" to='/About'>About</Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link active" to='/Products'>Products</Link>
          </li>
          <li class="nav-item">
            <Link class="nav-link active" to="/Pricing">Pricing</Link>
          </li>
          <li class="nav-item ">
            <Link class="nav-link active" to ='/Support'>Support</Link>
            
          </li>
          <li class="nav-link  ">
              <i class="fa fa-bars" aria-hidden="true"></i>

          </li>
        
        
        </ul>
    </div>
    </div>
  </nav>
        
      </h1> );
  }

  export default Navbar;