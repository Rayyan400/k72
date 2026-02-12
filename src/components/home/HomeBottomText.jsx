import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center lg:mb-0 mb-5 justify-center gap-2'>
      <p className='absolute lg:w-81 w-70 right-0 text-sm bottom-25 font-[font1] leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; doit être fait.</p>
      <div className='lg:border-3 border-2 hover:border-[#D3FD60] hover:text-[#D3FD60] lg:h-20 flex items-center pt-1 border-white rounded-full px-3 lg:px-9 uppercase'>
      <Link className='text-[6vw] lg:mt-4' to='/projects'>Projects</Link>
      </div>
      <div className='lg:border-3 border-2 hover:border-[#D3FD60] hover:text-[#D3FD60] lg:h-20 flex items-center pt-1 border-white rounded-full px-3 lg:px-9 uppercase'>
      <Link className='text-[6vw] lg:mt-4' to='/agence'>Agence</Link>
      </div>
    </div>
  )
}

export default HomeBottomText