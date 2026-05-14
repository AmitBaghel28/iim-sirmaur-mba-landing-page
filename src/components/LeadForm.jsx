import React, { useState } from 'react'

const LeadForm = () => {

    const [user, setUser] = useState({
        name : '',
        email : '',
        phone : '',
        designation : '',
        experience : ''
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        if(name === 'phone'){

            const onlyNumbers = value.replace(/\D/g, '');

            setUser({
                ...user,
                [name] : onlyNumbers
            });
        }

        else{

            setUser({
                ...user,
                [name] : value
            });
        }
    }

    const handleSubmit = (e) => {

        e.preventDefault();

        alert('Thank You! Our Team Will Contact You Soon.');

        setUser({
            name : '',
            email : '',
            phone : '',
            designation : '',
            experience : ''
        });
    }

  return (
    <>
        <section className='form-section' id='form-section'>

            <div className='form-content'>

                <div className='form-left'>

                    <p className='form-tag'>
                        Apply For Online MBA
                    </p>

                    <h1>
                        Start Your MBA Journey With IIM Sirmaur
                    </h1>

                    <p className='form-para'>
                        Fill out the form and download the brochure to explore program curriculum, eligibility, fee structure, and career opportunities.
                    </p>

                    <div className='form-points'>
                        <span>Weekend Live Classes</span>
                        <span>Industry-Focused Curriculum</span>
                        <span>Executive Alumni Network</span>
                    </div>

                </div>

                <div className='form-right'>

                    <form onSubmit={handleSubmit}>

                        <div className='input-box'>

                            <input 
                                type='text'
                                placeholder='Enter Your Name'
                                name='name'
                                value={user.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className='input-box'>

                            <input 
                                type='email'
                                placeholder='Enter Your Email'
                                name='email'
                                value={user.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className='input-box'>

                            <input 
                                type='tel'
                                placeholder='Enter Your Phone Number'
                                name='phone'
                                value={user.phone}
                                onChange={handleChange}
                                pattern='[0-9]{10}'
                                maxLength='10'
                                required
                            />

                        </div>

                        <div className='input-box'>

                            <input 
                                type='text'
                                placeholder='Current Designation'
                                name='designation'
                                value={user.designation}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className='input-box'>

                            <input 
                                type='number'
                                min='0'
                                placeholder='Years of Experience'
                                name='experience'
                                value={user.experience}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className='input-box'>

                            <button type='submit'>
                                Download Brochure
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </section>
    </>
  )
}

export default LeadForm