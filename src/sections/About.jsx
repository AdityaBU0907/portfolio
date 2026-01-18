import React from 'react'

const About = () => {
  return (
    <section id='about' className='min-h-screen flex items-center justify-center px-6'>
        <div className='max-w-3xl text-center'>
            <h2 className='text-4xl font-bold mb-6'>About me</h2>

            <p className='text-gray-400 leading-relaxed'>
                I’m Aditya, a B.Tech student who loves building things with code.
          I work with React, Node.js, Linux, and enjoy solving real-world
          problems using technology. I like exploring systems deeply — from
          web apps to operating systems.
            </p>
        </div>
    </section>
  )
}

export default About