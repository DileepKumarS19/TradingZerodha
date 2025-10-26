import React from 'react';

function Hero() {
    return ( 
        <div className='container border-bottom mb-5'>
            <div className='row text-center mt-4 p-3 text-muted mb-5'>
                <h1 className='mt-5'>Zerodha Products</h1>
                <h4 className='mt-3 mb-4 fs-4 '>Sleek, modern, and intuitive trading platforms</h4>
                <p className='mb-5'>Check out our <a href='#' style={{textDecoration:'none'}}>investment offerings →</a></p>
            </div>
        </div>
     );
}

export default Hero;