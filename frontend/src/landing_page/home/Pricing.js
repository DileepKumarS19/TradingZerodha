import React from 'react';

function Pricing() {
    return ( 
        <div className='container text-muted'>
            <div className='row'>
                <div className='col-4'>
                    <h1>Unbeatable pricing</h1>
                    <p className='text-muted'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='https://zerodha.com/charges/' style={{textDecoration:"none"}}>See pricing <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className='col-2'></div>
                <div className='col-6'>
                   <div className='row text-center'>
                    <div className='col border p-3' >
                        <h1 className='mb-3'> ₹0</h1>
                        <p>Free equity delivery and<br></br> direct mutual funds</p>
                    </div>
                    <div className='col border p-3' >
                        <h1 className='mb-3 '> ₹20</h1>
                        <p>Intraday and f&O</p>
                    </div>
                   </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;