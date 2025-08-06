'use client'

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeInUp, scaleIn } from '@/utils/animations';
import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="py-28 ">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            className='flex justify-center items-center mb-4'
            {...scaleIn}
            transition={{ delay: 0.2 }}
          >
            <Image 
              src="/WA img.jpg" 
              alt="Profile" 
              width={128} // Match these with your desired base size
              height={128}
              className="rounded-full w-32 h-32 object-cover ring-2 ring-primary 
                   hover:ring-4 hover:ring-secondary transition-all duration-300"
      />
          </motion.div>

          <h1 className='text-4xl md:text-6xl font-bold mb-6'>
              Hi , I&apos;m  <span className='text-primary'>Ahmed</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8"
            {...fadeInUp}>
            MERN & PERN Stack Developer &nbsp; | &nbsp; Open Source Contributor
          </p>

          <div className="flex justify-center space-x-5 mb-8">
            <Link href="https://github.com/AhmedHawash321" className='text-2xl text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors'
            >
              <FaGithub/>
            </Link>

            <Link href="https://www.linkedin.com/in/ahmed-hawash-21b992149/" className='text-2xl text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors'
            >
              <FaLinkedin />
            </Link>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-4"
            {...fadeInUp}>
            <Link href='/projects' className='bg-primary inline-block w-full md:w-auto text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors'>
              View Projects
            </Link>

            <Link
                href="/contact"
                className=" inline-block w-full bg-gray-500  md:w-auto text-gray-800 dark:text-white px-8 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Contact Me
              </Link>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero;
