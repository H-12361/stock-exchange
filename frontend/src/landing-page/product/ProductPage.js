import React from 'react';
import Hero from './Hero';
import RightSection from'./RightSection'
import LeftSection from './LeftSection';
import Universe from './Universe';
function ProductPage() {
  return ( <>
   <Hero/>
    
    <LeftSection imageURL ="media/images/products-kite.png"
  productName=" Kite"
  productDesription=" Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
  tryDemo=" <p>Try demo </p>"
  learnMore= " Learn More  "
  googlePlay="media/images/google-play-badge.svg"
  appStor="media/images/appstore-badge.svg"/>

  <RightSection imageURL="media/images/products-console.png" productName="Console" productDesription=" Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices." 
  learnMore="Learn More "/>
   <LeftSection imageURL ="media/images/products-kite.png"
  productName=" Kite"
  productDesription=" Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
  tryDemo=" <p>Try demo </p>"
  learnMore= " Learn More  "
  googlePlay="media/images/google-play-badge.svg"
  appStor="media/images/appstore-badge.svg"/>
   
   
   <RightSection imageURL="media/images/kite-api.svg " productName="Kite Connect API" productDesription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase." 
  learnMore=" Kite Connect "/>
   <LeftSection imageURL ="media/images/products-coin.png"
  productName="Kite"
  productDesription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices. "
  tryDemo=" <p>Try demo </p>"
   googlePlay="media/images/google-play-badge.svg"
  appStor="media/images/appstore-badge.svg"/>

   
   <LeftSection imageURL ="media/images/varsity-products.svg"
  productName=" Kite"
  productDesription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
 
 />
 
    <Universe/>
  </>
   
  )

}

export default ProductPage;