import ProjectCard from '../components/projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Projects = () => {

  const projects = [{
    image1:'../../images/nav2.png',
    image2:'../../images/nav1.jpg',
  },{
    image1:'../public/images/card5.jpg',
    image2:'../../images/card10.jpg',
  },{
    image1:'../../images/card2.jpg',
    image2:'../../images/card1.jpg',
  },{
    image1:'../../images/card4.jpg',
    image2:'../../images/card3.jpg',
  }]

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function(){
    gsap.from('#hero',{
      height:'50px',
      stagger:{
        amount: 1.5
      },
      scrollTrigger:{
        trigger:'.lol',
        start:'top 100%',
        end:'top -150%',
        scrub:true
      }
    })
  })

  return (
    <div className='lg:p-3 p-1 mb-[10vw]'>
      <div className='pt-[36.5vh]'>
        <h1 className='font-[font2] lg:text-[15vw] text-6xl uppercase'>Projects</h1>
      </div>
      <div className='lol -lg:mt-20'>
        {projects.map(function (elem, idx) {
          return <div key={idx} id='hero' className='w-full lg:h-[400px] flex lg:flex-row flex-col mb-2 lg:gap-2 gap-1'>
            <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div>
        })}
      </div>
    </div>
  )
}

export default Projects
