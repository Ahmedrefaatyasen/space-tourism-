import React from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const Nav = () => {
    const[isOpen,setIsOpen]=React.useState(false);
    return (
        <nav className='flex justify-between items-center '>
            <img src="assets/shared/logo.svg" className='p-[50px]' alt="Logo" />
         
            <ul className='hidden sm:flex sm:relative sm:items-center sm:w-[60%] md:w-[50%]  bg-[#3F4E63]/50 bg-opacity-50 backdrop-blur sm:py-[20px] sm:px-2.5  md:py-[25px] gap-7 md:px-[100px] text-[#DBDFF8]' >
                   <div className='sm:hidden md:block md:absolute md:right-[630px] md:w-[550px] md:h-0.5 md:bg-[#222430]'></div>
                <li className='hover:underline underline-offset-25'><Link to={'/'}>00 Home</Link></li>
                <li className='hover:underline underline-offset-25'><Link to={'./destination'}>01 Destination</Link></li>
                <li className='hover:underline underline-offset-25'><Link to={'./crew'}>02 Crew</Link></li>
                <li className='hover:underline underline-offset-25'><Link to={"technolgy"}>03 Technolgy</Link></li>
            </ul>
            <GiHamburgerMenu onClick={()=>setIsOpen(!isOpen)} className=' text-white text-5xl m-[50px] cursor-pointer sm:hidden'/>
            {
                isOpen && (
                    <ul className='absolute top-0 left-0 w-full h-[400px] bg-black text-white flex flex-col items-center justify-center gap-10 text-2xl'>
                        <li><Link to={'/'}>00 Home</Link></li>
                        <li><Link to={'./destination'}>01 Destination</Link></li>
                        <li><Link to={'./crew'}>02 Crew</Link></li>
                        <li><Link to={"technolgy"}>03 Technolgy</Link></li>
                        <li onClick={()=>setIsOpen(false)} className='text-red-500 text-3xl cursor-pointer'> x</li>
                    </ul>
                )
            }

            
        </nav>
    );
}

export default Nav;
