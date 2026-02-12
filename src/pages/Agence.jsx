import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imgDivRef = useRef(null)
  const imgRef = useRef(null)

  const imageArray = [
    '../public/images/img1.jpg',
    '../public/images/img2.jpg',
    '../public/images/img3.jpg',
    '../public/images/img4.jpg',
    '../public/images/img5.jpg',
    '../public/images/img6.jpg',
    '../public/images/img7.jpg',
    '../public/images/img8.jpg',
  ]

  useGSAP(function(){
    gsap.to(imgDivRef.current,{
      scrollTrigger:{
        trigger: imgDivRef.current,
        markers: true,
        start: 'top -60x',
        end: 'top -200%',
        scrub: true,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let ImgIndex;
          if (elem.progress < 1) {
            ImgIndex = Math.floor(elem.progress * imageArray.length)
          }else {
            ImgIndex = imageArray.length -1
          }
          imgRef.current.src = imageArray[ImgIndex]

        }
      }
    })

  })

  return (
  <div>
      <div className='section1 relative py-1'>
      <div ref={imgDivRef} className='absolute overflow-hidden lg:h-[20vw] h-[33vw] lg:w-[15vw] w-[25vw] lg:rounded-3xl rounded-2xl lg:top-28 lg:left-[30vw] left-[25vw] bg-red-500'>
        <img ref={imgRef} className='h-full w-full object-cover' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
      </div>
      <div className='relative lg:font-[font1] font-[font2]'>
      <div className='lg:mt-[55vh] mt-[28vh]'>
        <h1 className='lg:text-[20vw] text-[18vw] text-center uppercase leading-[18vw]'>Soixan7e<br/>Douze</h1>
      </div>
      <div className='lg:ms-[40vw] mt-13 p-2'>
        <p className='lg:text-5xl text-[5vw]  lg:leading-[4vw] leading-5'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité<br/>nourrit notre créativité. On<br/> reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
      </div>
    </div>
    </div>
    <div className='section2 h-screen'>
      
    </div>
  </div>
    
  )
}

export default Agence