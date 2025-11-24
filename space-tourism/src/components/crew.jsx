import React, { useEffect, useState } from 'react';


const Crew = () => {
    const [crewData,setCrewData] =useState({})
    const [selectedCrew,setSelectedCrew]= useState(0);
    useEffect(() => {
        fetch('/data.json')
          .then((response) => response.json())
            .then((data) => setCrewData(data.crew));
        
      }, [crewData]); 
      const handleCrewChange = (index) => {
        setSelectedCrew(index);
        

      }
    return (
        <section className=' px-3 py-5 flex flex-col-reverse gap-5 md:px-40 sm:flex sm:flex-col sm:mx-auto sm:justify-center sm:items-center sm:gap-7 md:flex md:justify-between md:flex-row md:items-start md:py-[100px]'>
        
            <div className=' md:flex md:justify-between sm:items-center sm:justify-center sm:pt-10 sm:flex sm:flex-col sm:gap-10'>
                
                <div className='flex flex-col gap-5 sm:text-[#DBDFF8] sm:w-[50%] sm:flex sm:flex-col sm:gap-6'>
                <h1 className='text-white text-2xl capitalize '><span className='text-gray-500'>02</span> meet your crew </h1>
                <h2 className='capitalize text-2xl text-gray-500'>{crewData[selectedCrew]?.role}</h2>
                <h1 className='capitalize text-4xl text-white'>{crewData[selectedCrew]?.name}</h1>
                <p className='text-[14px] text-gray-500'>{crewData[selectedCrew]?.bio}</p>
                

                    <div className='flex gap-4'>
                    <span onClick={() => handleCrewChange(0)} className={selectedCrew==0?'w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-white':`w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-gray-500`}></span>
                    <span onClick={() => handleCrewChange(1)} className={selectedCrew==1?'w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-white':`w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-gray-500`}></span>
                    <span onClick={() => handleCrewChange(2)} className={selectedCrew==2?'w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-white':`w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-gray-500`}></span>
                    <span onClick={() => handleCrewChange(3)} className={selectedCrew==3?'w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-white':`w-3 cursor-pointer h-3 border inline-block border-transparent rounded-[50%] bg-gray-500`}></span>
                </div>
                
                </div>
            
               
            </div>
             <div>
                <img src={crewData[selectedCrew]?.images.png} alt="crew member" />
                </div>
            
        </section>
    );
}

export default Crew;
