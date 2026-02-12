import React from 'react'

const ProjectCard = (props) => {
  return (
    <>
        <div className='relative group lg:w-1/2 h-full overflow-hidden transition-all duration-500 hover:rounded-[50px]'>
            <img 
              className='h-full w-full object-cover transition-all duration-500'
              src={props.image1} 
              alt="project"
            />
            <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 left-0 flex items-center justify-center h-full w-full bg-black/10'>
              <h2 className='uppercase text-5xl text-white font-[font1] pt-2 px-3 border-3 rounded-full border-white'>Voir le project</h2>
            </div>
        </div>
        <div className='relative group lg:w-1/2 h-full overflow-hidden transition-all duration-500 hover:rounded-[50px]'>
            <img 
              className='h-full w-full object-cover transition-all duration-500'
              src={props.image2} 
              alt="project"
            />
            <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 left-0 flex items-center justify-center h-full w-full bg-black/10'>
              <h2 className='uppercase text-5xl text-white font-[font1] pt-2 px-3 border-3 rounded-full border-white'>Voir le project</h2>
            </div>
        </div>   
    </>
  )
}

export default ProjectCard