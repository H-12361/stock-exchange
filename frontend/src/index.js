import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Homepage from './landing-page/home/Homepage';
import {BrowserRouter,Route ,Routes } from "react-router-dom" //use to septup routes
import Signup from './landing-page/signup/Signup'
import ProductPage from'./landing-page/product/ProductPage'
import Pricing from './landing-page/pricing/Hero'
import Support from './landing-page/support/Support'
import AboutPage from './landing-page/about/AboutPage';
import Navbar from './landing-page/Navbar';
import Footer from './landing-page/Footer';
import Notfoud from './landing-page/home/Notfound';





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
   {/* //two common router we use  impot here directly */}
  <Navbar/>
   <Routes>
   
    

    <Route path='/'element={<Homepage/> }/>
    <Route path='/Signup' element={<Signup/>}/>
    <Route path='/Products' element={<ProductPage/>}/>
    <Route path='/Pricing' element={<Pricing/>}/>
    <Route path='/About' element={<AboutPage/>}/>
    <Route path='/Support' element={<Support/>}/>
    <Route path='*' element={<Notfoud/>}/>
    

   </Routes>
   <Footer/>
  </BrowserRouter>
);



