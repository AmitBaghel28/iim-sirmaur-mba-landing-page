import React from 'react'

const Footer = () => {
  return (
    <>
        <footer className='footer-section'>

            <div className='footer-row'>

                <div className='footer-box'>

                    <h2>IIM Sirmaur</h2>

                    <p>
                        India's First AI-Native MBA for Working Professionals with live online weekend classes and industry-focused curriculum.
                    </p>

                </div>

                <div className='footer-box'>

                    <h3>Program</h3>

                    <ul>
                        <li>Online MBA</li>
                        <li>Data Science & AI</li>
                        <li>Weekend Classes</li>
                        <li>Campus Immersion</li>
                    </ul>

                </div>

                <div className='footer-box'>

                    <h3>Contact</h3>

                    <ul>
                        <li>+91 98765 43210</li>
                        <li>admissions@iimsirmaurmba.in</li>
                        <li>Himachal Pradesh, India</li>
                    </ul>

                </div>

            </div>

            <div className='footer-bottom'>
                <p>
                    © 2026 IIM Sirmaur Online MBA. All Rights Reserved.
                </p>
            </div>

        </footer>
    </>
  )
}

export default Footer