import { PiStarFourFill } from "react-icons/pi";
import { HiDownload } from "react-icons/hi";
import React from 'react'
import { motion, Variants } from 'framer-motion';

const About = () => {
    const container: Variants = {
        hidden: {},
        show: { transition: { staggerChildren: 0.2 } },
    };

    const item: Variants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };
    return (
        <section className='mt-12 pb-8' id='about'>
            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='text-center'>
                <p className='text-center font-semibold inline-flex items-center gap-1 border-1 border-outer py-1.5 px-3 rounded-2xl mb-4'>
                    <PiStarFourFill className='text-lg' />
                    About Me
                </p>
                <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold text-gradient mb-8'>
                    Turning coplex problems <br />
                    into simple designs
                </h2>
            </motion.div>
            {/* About data */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12'>
                {/* Card1 */}
                <motion.div
                    variants={item}
                    whileHover={{ scale: 1.05 }}
                    className='bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center border border-outer'>
                    <h3 className='text-5xl md:text-6xl font-bold text-bold text-gradient mb-2'>40</h3>
                    <p className='text-gray-700 font-medium text-lg'>Happy Clients</p>
                </motion.div>
                {/* Card2 */}
                <motion.div
                    variants={item}
                    whileHover={{ scale: 1.05 }}
                    className='bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center border border-outer'>
                    <h3 className='text-5xl md:text-6xl font-bold text-bold text-gradient mb-2'>2+</h3>
                    <p className='text-gray-700 font-medium text-lg'>Years of experience</p>
                </motion.div>
                {/* Card3 */}
                <motion.div
                    variants={item}
                    whileHover={{ scale: 1.05 }}
                    className='bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center border border-outer'>
                    <h3 className='text-5xl md:text-6xl font-bold text-bold text-gradient mb-2'>50+</h3>
                    <p className='text-gray-700 font-medium text-lg'>Project done</p>
                </motion.div>
            </motion.div>
            {/* Content text */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className='grid grid-cols-1 lg:grid-cols-3 gap-12 items-start'>
                <div className='lg:col-span-2 space-y-6'>
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                        className='text-gray-600 text-lg leading-relaxed'>
                        I wonder if I've been changed in the the night? Let me think. Was I the same when I got up this morning?
                        I almost think I can remember feeling a little different. But if I'm not the same, the next question is
                        'Who in the world am I?' Ah, that's the great puzzle!
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        viewport={{ once: true }}
                        className='text-gray-600 text-lg leading-relaxed'>
                        Be what you would seem to be - or, if you like it put more simply - never imagine yourself not to be
                        otherwise than what it might appear to others that you were or might have been was not otherwise
                        than what you had been would have appeared to them to be otherwise.
                    </motion.p>
                    {/* Download button */}
                    <motion.a
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        viewport={{ once: true }}
                        href="/assets/resume.pdf"
                        className='custom-gradient py-3 px-8 text-white rounded-full font-semibold flex items-center justify-center gap-2 w-max hover:opacity duration-300' download>
                        Download CV
                        <HiDownload className="text-lg" />
                    </motion.a>
                </div>
                {/* Right side content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className='lg:col-span-1 space-y-4'>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <p className='text-gray-500 text-sm font-medium mb-1'>Name</p>
                        <p className='text-gray-800 text-xl font-semibold'>Ajikaran Ramesh </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <p className='text-gray-500 text-sm font-medium mb-1'>Phone</p>
                        <p className='text-gray-800 text-xl font-semibold'>0779060372</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <p className='text-gray-500 text-sm font-medium mb-1'>Email</p>
                        <p className='text-gray-800 text-xl font-semibold'>ajikaran@gmail.com</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <p className='text-gray-500 text-sm font-medium mb-1'>Location</p>
                        <p className='text-gray-800 text-xl font-semibold'>Daho, Dubai</p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    )
}

export default About
