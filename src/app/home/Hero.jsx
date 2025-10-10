// HeroSection.jsx
import Image from 'next/image';
import React from 'react'; 
import Image1 from '../../../public/image1.png'; // Ensure the image is in the public folder or adjust the path accordingly
const HeroSection = () => (
    <section className="flex flex-col items-center justify-center text-center bg-gradient-to-t from-[#016952]  to-[#004733] min-h-[80vh] px-4 relative">
        <h1 className="font-bold text-white text-8xl md:text-10xl mt-16 mb-6">
            The first <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-purple-400 to-pink-500">
                AI-powered
            </span>{" "}
            Mortgage
        </h1>
        <p className="text-white/90 text-xl md:text-2xl mb-8 max-w-3xl">
            Our tech unlocks lower rates, higher chances of approval,
            and a lightning-fast process from approval to closing. Over $100 billion funded.
        </p>
        <button className="bg-green-400 hover:bg-green-500 text-black font-semibold px-9 py-4 rounded-full mb-8 transition-transform duration-150 transform hover:scale-105">
            Start my pre-approval
        </button>
        <span>3 min | No hard credit check</span>
        {/* <div className="absolute bottom-8 right-10 flex items-center bg-white px-4 py-2 rounded shadow-md">
            <span className="font-bold mr-2 text-[#02654F]">Better Forever</span>
            <span className="text-gray-700 text-sm mr-2">Save on future home loans with $0 origination fees.</span>
            <a href="#" className="text-green-700 font-medium text-sm">See details &rarr;</a>
        </div> */}
        <div className="flex-1 flex justify-center mt-13 lg:mt-0">
            <Image
                src={Image1} // Ensure Image1 is imported at the top
                alt="Hero Visual"
                className="w-full max-w-md object-cover"
            />
        </div>
    </section>
);

export default HeroSection;
