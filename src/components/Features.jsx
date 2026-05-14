import React from 'react'

const featureData = [
    {
        id : 1,
        title : '100% Live Online Weekend Classes',
        para : 'Attend live interactive classes designed for working professionals.'
    },
    {
        id : 2,
        title : 'Direct IIM Alumni Status',
        para : 'Become part of the prestigious IIM alumni network after completion.'
    },
    {
        id : 3,
        title : '24-Month Duration',
        para : 'Structured MBA program with campus immersions and industry exposure.'
    },
    {
        id : 4,
        title : 'AI-Powered Specializations',
        para : 'Specializations in Finance, Marketing, and Operations with AI integration.'
    }
]

const Features = () => {
  return (
    <>
        <section className='feature-section'>

            <div className='section-title'>
                <p>Program Highlights</p>
                <h1>Why Choose This MBA Program?</h1>
            </div>

            <div className='feature-row'>

                {featureData.map((item) => (
                    <div key={item.id} className='feature-card'>

                        <div className='feature-number'>
                            <span>0{item.id}</span>
                        </div>

                        <h2>{item.title}</h2>

                        <p>{item.para}</p>

                    </div>
                ))}

            </div>

        </section>
    </>
  )
}

export default Features