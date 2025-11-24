import React from 'react';

const DestinationToggel = ({name,disc,distance,travel}) => {
    return (
        <div>
            <h1 className='text-6xl font-bold text-white'>{name}</h1>
            <p className='  mt-3 mb-2.5 text-[18px]  text-[#D0D6F9]'>{disc}</p>
            <hr className='border-[#383B4B] mb-7 mt-7'/>
            <div className='flex flex-col sm:flex sm:justify-center gap-5'>
                <p className='flex sm:flex sm:flex-col text-lg'>Avg:Distance <span>{distance}</span></p>
                <p className='flex sm:flex sm:flex-col text-lg'>Est:Travel Time <span>{travel}</span></p>
            </div>
        </div>
    );
}

export default DestinationToggel;
