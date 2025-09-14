import React from 'react'
import Marquee from 'react-fast-marquee'
import {companies} from '../../Data/Data';

const Companies = () => {
  return (
    <div  className='flex flex-col mt-20 gap-7'>
        <div className='text-4xl font-semibold text-mine-shaft-100 text-center'>
            Trusted by <span className='text-bright-sun-400'>1000+</span> Companies
        </div>
        <Marquee pauseOnHover={true}>
            {companies.map((company, index) => (
                <div key={index} className='mx-8 px-2 py-1 hover:bg-mine-shaft-900 rounded-xl cursor-pointer'>
                <img className='h-14' src={`${company}.png`} alt={`${company} logo`} />
                </div>
            ))}

            <div>
                <img src="" alt="" />
            </div>
        </Marquee>

    </div>
  )
}

export default Companies
