import React from 'react'

const Hero2 = () => {
    return (
        <div className='flex flex-col gap-5 gap-x-3 justify-center items-center'>
            <div className="border-b border-gray-600 mb-[5%] mt-[5%]"></div>

            <h2 className="text-5xl max-md:text-5xl  min-md:text-5xl font-semibold mb-8">Check your homebuying power</h2>
            <button className="h-12 w-sm bg-green-700 text-white px-3 rounded-md hover:bg-green-900 transition-colors">

                See what I am qualified for
            </button>
            <h3 className="text-gray-600  px-4 py-2 text-sm">...in as little as 3 minutes –

                no credit impact</h3>
            <div className="border-b border-gray-600 mb-[5%] mt-[5%]"></div>

        </div>
    )
}

export default Hero2
