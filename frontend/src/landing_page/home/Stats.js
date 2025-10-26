import React from 'react';

function Stats() {
    return ( 
        <div className='container'>
            <div className='row p-5'>
                <div className='col-6 p-5 mr-5'>
                    <h1 className='mb-5'>Trust with confidence</h1>
                    <div >
                        <h4>Customer-first always</h4>
                        <p className='text-muted'>That's why 1.5+ crore customers trust Zerodha with ₹4.5+ lakh crores of equity investments and contribute to 15% of daily retail exchange volumes in India. </p>
                    </div>
                    <div>
                        <h4>No spam or gimmicks</h4>
                        <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    </div>
                    <div>
                        <h4>The Zerodha universe</h4>
                        <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div>
                        <h4>Do better with money</h4>
                        <p className='text-muted'>With initiatives like<a href='https://support.zerodha.com/category/trading-and-markets/kite-features/nudges/articles/what-is-nudge' style={{textDecoration: "none"}}> Nudge</a> and <a href='https://support.zerodha.com/category/console/profile/killswitch/articles/what-is-the-kill-switch' style={{textDecoration: "none"}}>Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </div>
                </div>
                <div className='col-6 ml-5 mt-2 p-5'>
                    <img src='media/images/ecosystem.png' alt='ecosystem-img' style={{width:"95%"}}></img>
                    <div className='row '>
                        <div className='col-6'>
                            <a className='mx-3' href='https://zerodha.com/products'style={{textDecoration: "none"}}>Explore our products <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
                        </div>
                        <div className='col-6 mr-5'>
                            <a  href='https://kite-demo.zerodha.com/' style={{textDecoration: "none"}}> Try Kite demo <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;