import React,{useEffect, useState} from 'react';

const Technology = () => {
    const [techData,setTechData]=useState({})
    const [selectedTech,setSelectedTech]=useState(0);

    useEffect(() => {
        fetch('/data.json')
          .then((response) => response.json())
            .then((data) => setTechData(data.technology));
            console.log(techData);
    }, [techData]);
    const handleTechChange = (index) => {
        setSelectedTech(index);
    }
    return (
        <section className='mx-auto px-8 py-8 sm:py-[100px] sm:pl-40 '>
            <h1 className='mb-6 text-3xl text-white'><span className='text-gray-500'>03</span> space launch 101</h1>
            <div className='flex flex-col-reverse gap-7 sm:flex sm:flex-col-reverse sm:items-center sm:justify-center md:flex md:flex-row  md:justify-between md:gap-10 md:mt-10'>
                <div className='flex flex-col items-center gap-6 md:flex md:flex-row  md:justify-around '>
                <div className=' flex gap-4 sm:flex  sm:gap-5 sm:mt-5 md:flex md:flex-col md:gap-5 md:w-[10%]'>
                    <span onClick={() => handleTechChange(0)} className={ selectedTech==0?'inline-flex cursor-pointer items-center justify-center w-[70px] text-center h-[70px]  border border-transparent bg-white rounded-[50%] text-2xl':'inline-flex cursor-pointer items-center justify-center w-[70px] text-center h-[70px] bg-transparent border border-gray-500 rounded-[50%] text-2xl text-white'}>1</span>
                    <span  onClick={() => handleTechChange(1)} className={selectedTech==1?'inline-flex cursor-pointer items-center justify-center w-[70px] text-center h-[70px]  border border-transparent bg-white rounded-[50%] text-2xl':'inline-flex cursor-pointer items-center justify-center w-[70px] text-center h-[70px] bg-transparent border border-gray-500 rounded-[50%] text-2xl text-white'}>2</span>
                    <span onClick={() => handleTechChange(2)} className={selectedTech==2?'inline-flex cursor-pointer items-center justify-center w-[70px]  text-center h-[70px]  border border-transparent bg-white rounded-[50%] text-2xl':'inline-flex cursor-pointer items-center justify-center w-[70px]  text-center h-[70px] bg-transparent border border-gray-500 rounded-[50%] text-2xl text-white'}>3</span>

                </div>
                <div className='sm:w-[45%]'>
                    <h2 className='text-gray-500'>the terminology...</h2>
                    <h1 className='text-4xl text-white'>{techData[selectedTech]?.name}</h1>
                    <p className='text-gray-500 text-[14px]'>{techData[selectedTech]?.description}</p>
                </div>
                </div>
                <div className='sm:w-[45%]'>
                    <img src={techData[selectedTech]?.images.portrait} className='' alt="technology image" />
                </div>
                <div>

                </div>

            </div>
            
        </section>
    );
}

export default Technology;
