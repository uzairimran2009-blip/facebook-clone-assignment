import React from 'react'
import './layout.css'

const Header = () => {
    return (
        <header className=''>
            <div className='header-left'>
                <img src="facebook images/header/communication.png" alt="communication" />
                    <div className="search">
                        <img src="facebook images/header/imgi_25_default.png" alt="imgi_25_default" />
                            <input type="text" placeholder="Search Facebook" />
                            </div>
                    </div>
                    <div className="header-center">
                        <div className="header-center-img">
                            <img src="facebook images/header/imgi_5_default.png" alt="imgi_5_default" />
                        </div>
                        <div className="header-center-img">
                            <img src="facebook images/header/imgi_6_default.png" alt="imgi_6_default" />
                        </div>
                        <div className="header-center-img">
                            <img src="facebook images/header/imgi_7_default.png" alt="imgi_7_default" />
                        </div>
                        <div className="header-center-img">
                            <img src="facebook images/header/imgi_8_default.png" alt="imgi_8_default" />
                        </div>
                        <div className="header-center-img">
                            <img src="facebook images/header/imgi_30_default.png" alt="imgi_30_default" />
                        </div>
                    </div>

                    <div className="header-right">
                        <div className="header-right-img">
                            <img src="facebook images/header/imgi_10_default.png" alt="imgi_10_default" />
                        </div>
                        <div className="header-right-img">
                            <img src="facebook images/header/imgi_11_default.png" alt="imgi_11_default" />
                        </div>
                        <div className="header-right-img">
                            <img src="facebook images/header/imgi_12_default.png" alt="imgi_12_default" />
                        </div>
                        <div className="header-right-img" id="user-img">
                            <img src="facebook images/header/5457b631-5dfc-4a6e-846e-d42ced01c0f6.png"
                                alt="5457b631-5dfc-4a6e-846e-d42ced01c0f6" />
                                <div className="header-right-user-img-arow">
                                    <img src="facebook images/header/imgi_14_default.png" alt="imgi_14_default" />
                                </div>
                        </div>
                    </div>
                </header>
                )
}

                export default Header