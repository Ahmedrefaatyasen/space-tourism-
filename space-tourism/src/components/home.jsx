import React from 'react';

const Home = () => {
    return (
        <section className='px-5 py-5 flex flex-col items-center justify-center gap-7 sm:py-[100px] md:px-[160px] md:py-[200px] sm:flex sm:flex-col sm:justify-center sm:items-center sm:gap-7 md:flex md:justify-between md:flex-row md:items-start'>
            <div>
            <p className='text-gray-400'>so you want to travel to <br></br><strong className='inline-block  text-white text-8xl font-light py-6 '>space</strong><br /> lets face it: if you want to go to space you might as well <br/>genuinely go to outer space and not hover kind of on the <br/> edge of it.well set back ,and relax because we will give you <br/>a truly out of this world experience!   </p>
            </div>
            <div>
            <button className='bg-white text-black rounded-full w-[274px] h-[274px] text-4xl font-light'>Explore</button>
            </div>
            
        </section>
    );
}

export default Home;
