import React from 'react'
import Image from 'next/image'
import WppButton from '../Button/WppButton'

function Section01() {
    return (
        <div className='grid-container'>
            <div className="hero-container relative w-full h-[700px] sm:h-[700px] md:h-[700px] lg:h-screen xl:h-screen 2xl:h-screen overflow-hidden">
                <Image
                    src="/Images/Products/Bg.jpg"      // Local image in public folder
                    alt="Hero Image"
                    fill                        // makes image cover the parent
                    style={{ objectFit: "cover" }}
                    className="rounded-apple-hero"
                    priority                    // loads fast for hero images
                />
                <div className="absolute inset-0 px-2 sm:px-5 md:px-10 ">
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="grid lg:grid-cols-2 items-center w-full">

                            {/* Left */}
                            <div>
                                
                                    <h1 className="uppercase text-[40px] sm:text-[50px] md:text-[60px] lg:text-[60px] xl:text-[70px] 2xl:text-[90px] encode-sans-medium  animate-fade-in-up bg-gradient-to-r from-[#191919] to-[#383838] bg-clip-text text-transparent" style={{ animationDelay: '0.1s' }}>
                                    Pure &
                                    </h1>

                                    
                             

                                <div className="ml-[10px] md:ml-[50px] lg:ml-[20px]">
                                    <h1 className="uppercase text-[40px] sm:text-[50px] md:text-[60px] lg:text-[60px] xl:text-[70px] 2xl:text-[90px] encode-sans-mediumnew  animate-fade-in-up bg-gradient-to-r from-[#191919] to-[#919191] bg-clip-text text-transparent" style={{ animationDelay: '0.3s' }}>
                                    Premium
                                    </h1>
                                </div>
                                <div className="sm:flex items-center gap-2 lg:gap-2">
                                <h1 className="uppercase text-[40px] sm:text-[50px] md:text-[60px] lg:text-[60px] xl:text-[70px] 2xl:text-[90px] encode-sans-medium  animate-fade-in-up bg-gradient-to-r from-[#191919] to-[#919191] bg-clip-text text-transparent" style={{ animationDelay: '0.4s' }}>
                                Spices
                                </h1>
                                <div className="animate-fade-in my-4 sm:my-0" style={{ animationDelay: '0.2s' }}>
                                        <WppButton />
                                    </div>
                                    </div>
                                <div>
                                    <div className='mt-4 sm:mt-6 md:mt-8 lg:mt-10 xl:mt-12 2xl:mt-14 flex items-end gap-6 lg:ml-[20px] xl:ml-[100px] 2xl:ml-[100px] '>

                                        <div className='animate-fade-in-up' style={{ animationDelay: '0.6s' }}>

                                            <p className='description'>
                                                Manufactured in our GMP certified facility with consistent quality and authentic Sri Lankan taste. Available in various pack sizes for retail and bulk orders.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right */}
                            <div className="relative w-full h-[25vh] sm:h-[40vh] md:h-[25vh] lg:h-[40vh] xl:h-[70vh] 2xl:h-[80vh] animate-scale-in" style={{ animationDelay: '0.7s' }}>
                                <Image
                                    src="/Images/About/HeroProduct.png"
                                    alt="Hero Image"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>

                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Section01