import React, { useEffect, useState } from 'react';
import DestinationToggel from './destinationToggel';

const Destination = () => {
    const [mood,setMood]=useState('moon');
    const [data,setData]=useState({})
    useEffect(()=>{
        fetch('./data.json')
        .then((res)=>res.json())
        
        .then((res)=>setData(res))
        
    },[data])
    return (
        <section className='mt-20 mx-auto flex flex-col gap-5 items-center justify-center  sm:flex sm:flex-col sm:justify-center sm:items-center sm:gap-7 md:flex md:justify-between md:flex-row md:items-start' >
            <div className="w-[50%] flex flex-col items-center gap-20 text-center text-[#DBDFF8] capitalize text-2xl">
                <h3>0.1 pick your destination</h3>
                <img src={`/assets/destination/image-${mood}.png`} alt={mood}/>
            </div>
            <div className="mt-20 w-[50%] flex flex-col items-center gap-20 text-center text-[#DBDFF8] capitalize text-2xl">
                <nav>
                    <ul className='flex gap-2.5'>
                       <li ><a onClick={()=>setMood("moon")} className='text-[16px] hover:underline underline-offset-20 cursor-pointer  focus:underline'> Moon</a></li>
                        <li ><a onClick={()=>setMood("mars")} className='text-[16px] hover:underline underline-offset-20 cursor-pointer '>Mars</a></li>
                        <li ><a onClick={()=>setMood("europa")} className='text-[16px] hover:underline underline-offset-20 cursor-pointer '>Europa</a></li>
                        <li ><a onClick={()=>setMood("titan")} className='text-[16px] hover:underline underline-offset-20 cursor-pointer '>Titan</a></li>
                    </ul>
                </nav>
                <div>
                    {mood==='moon' &&<DestinationToggel name={data.destinations?.[0].name} disc={data.destinations?.[0].description} distance={data.destinations?.[0].distance} travel={data.destinations?.[0].travel}/>}
                    {mood==='mars' && <DestinationToggel name={data.destinations?.[1].name} disc={data.destinations?.[1].description} distance={data.destinations?.[1].distance} travel={data.destinations?.[1].travel}/>}
                    {mood==='europa' && <DestinationToggel name={data.destinations?.[2].name} disc={data.destinations?.[2].description} distance={data.destinations?.[2].distance} travel={data.destinations?.[2].travel}/>}
                    {mood==='titan' && <DestinationToggel name={data.destinations?.[3].name} disc={data.destinations?.[3].description} distance={data.destinations?.[3].distance} travel={data.destinations?.[3].travel}/>}
                </div>
            </div>
         
            
        </section>
    );
}

export default Destination;
