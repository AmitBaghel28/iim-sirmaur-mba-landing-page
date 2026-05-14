import React from 'react'

const eligibilityData = [
    {
        id : 1,
        title : 'Eligibility',
        info : "Bachelor's Degree (50%+) + Minimum 2 Years Work Experience"
    },
    {
        id : 2,
        title : 'Application Deadline',
        info : '31st July 2026'
    },
    {
        id : 3,
        title : 'Contact For Queries',
        info : '+91 98765 43210'
    }
]

const Eligibility = () => {
  return (
    <>
        <section className='eligibility-section'>

            <div className='section-title'>
                <p>Admission Details</p>
                <h1>Eligibility & Important Dates</h1>
            </div>

            <div className='eligibility-row'>

                {eligibilityData.map((item) => (
                    <div key={item.id} className='eligibility-card'>

                        <div className='eligibility-number'>
                            <span>0{item.id}</span>
                        </div>

                        <h2>{item.title}</h2>

                        <p>{item.info}</p>

                    </div>
                ))}

            </div>

        </section>
    </>
  )
}

export default Eligibility