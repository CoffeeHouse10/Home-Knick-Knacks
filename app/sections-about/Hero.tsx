import React from 'react'
import { words } from '../static/words'

const Hero = () => {
  return (
    <section className='relative overflow-hidden' id='hero'>
      <div className='absolute top-0 left-0 z-10'>

      </div>

      <div className='hero-layout'>
        {/* Text stuff here */}
        <header className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
          <div className='flex flex-col gap-7'>
            <div className="hero-text">
              <h1>
                Making
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="person"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>to make tech fun again!</h1>
            </div>

          </div>
        </header>
        {/* Cool 3D stuff here */}
      </div>
    </section>
  )
}

export default Hero