import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] pt-5 mt-72 lg:mt-0 text-center'>
        <div className='lg:text-[9.5vw] text-[12vw] uppercase justify-center flex items-center lg:leading-[8vw] leading-[10vw]'>
          L'étincelle
        </div>
        <div className='lg:text-[9.5vw] text-[12vw] uppercase justify-center flex items-strat lg:leading-[8vw] leading-[10vw]'>
            qui
            <div className='h-[7.5vw] w-[17vw] rounded-full -mt-2 overflow-hidden'>
                <Video/>
            </div>
            génère
        </div>
        <div className='lg:text-[9.5vw] text-[12vw] uppercase justify-center flex items-center lg:leading-[8vw] leading-[10vw]'>
          la créativité
        </div>
    </div>
  )
}

export default HomeHeroText