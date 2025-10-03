"use client";
import React, { useState } from 'react'
import Timeline from './Timeline';

const Hero = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div>
            {/* Section 1 */}
            <div className='flex flex-row spacing h-screen w-full m-auto mt-15 mb-10 font-sans'>
                <div className='flex-col md:flex-row justify-center items-center space-y-3 m-auto px-28'>
                    <h1 className='text-3xl font-semibold'>The status quo is broken</h1>
                    <p className='text-md mr-auto pr-15'>
                        The traditional processes around homeownership are opaque
                        and stressful. Fees aren’t transparent and some are simply
                        outrageous in size. Traditional mortgage lending is rife with
                        unnecessary fees and slow, painful processes. It’s a system set
                        up to benefit insiders — not you. Better.com CEO, Vishal Garg,
                        set out to change that.
                    </p>
                    <button className='h-15 w-50 mt-4 px-4 py-2 font-semibold bg-green-700 text-white rounded-md'>
                        Read Vishal&apos;s story
                    </button>
                </div>

                {/* Section 2 video */}
                <div className='justify-center items-center m-auto px-15 py-10'>
                    <section className="relative w-full h-1/2 flex items-center justify-center">
                        {!isPlaying ? (
                            <>
                                {/* Background Image */}
                                <img
                                    src="https://media.better.com/video/vishal-mission.jpg"
                                    alt="Hero Background"
                                    className="w-full h-full object-cover"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/40"></div>

                                {/* Play Button */}
                                <button
                                    onClick={() => setIsPlaying(true)}
                                    className="absolute flex items-center justify-center w-20 h-20 rounded-full bg-white/80 hover:bg-white text-black shadow-lg transition"
                                >
                                    ▶
                                </button>
                            </>
                        ) : (
                            // YouTube Video
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/watch?v=1KjYlLBM9j4&t=25s"
                                title="YouTube video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        )}
                    </section>
                </div>
            </div>

            {/* Section 3 */}
            <div className='flex-col bg-green-800 items-center text-white text-start h-[400px] w-full space-y-8 py-30 px-20 mt-10 mb-20'>
                <h1 className="text-6xl px-19 font-bold">How we’re changing things</h1>
                <p className='text-md px-20'>Homeownership is a huge part of our economy. Housing overall is a $33 trillion business, and mortgages account for $15 trillion. Yet home finance operates in the same way it has for decades — through opaque systems and expensive intermediaries whose interests are misaligned with consumers’.
                    <br />
                    That’s why Better.com is redefining the homeownership process from the ground up. We’re using technology to make it faster and more efficient, and humans to help make it friendly and enjoyable.</p>
            </div>

            {/* Section 4 */}
            <div className='flex flex-col text-center justify-center items-center space-y-3 m-auto mb-2 mt-10 px-14'>
                <h2 className='text-2xl font-bold justify-center'>Backed by</h2>
                <div className='flex flex-wrap justify-center items-center space-x-4'>
                    <a href="https://group.softbank/en/philosophy">A</a>
                    <a href="https://www.citi.com/">B</a>
                    <a href="https://www.ally.com/">C</a>
                    <a href="https://bank.pingan.com/english/index.shtml">D</a>
                    <a href="https://www.goldmansachs.com/">E</a>
                    <a href="https://www.kpcb.com/">F</a>
                    <a href="https://www.americanexpress.com/">G</a>
                </div>
            </div>

            {/* Company Timeline */}
            <div className='flex flex-col text-center justify-center items-center space-y-3 m-auto mb-2 mt-10 px-14'>
                <h2 className='text-2xl font-bold justify-center'>Company Timeline</h2>
                <div className='flex flex-wrap justify-center items-center space-x-4'>
                    <Timeline />
                </div>
            </div>
        </div>
    )
}

export default Hero
