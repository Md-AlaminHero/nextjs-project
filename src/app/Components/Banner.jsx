import React from 'react'

export default function Banner() {
    return (
        <div className=' mx-auto mb-10 mt-'>
            <div className="hero  min-h-screen">
                <div className="hero-content flex-col gap-5 lg:flex-row">
                    <div className="hero-content flex-col lg:flex-row rounded-3xl">
                        <img
                            src="https://i.postimg.cc/4Nwn7TFB/133273-11-apple-iphone-png-free-photo-800x800.png"
                            className=" rounded-lg shadow-2xl flex-1"
                        />
                    </div>
                    <div className='flex-1'>
                        <h1 className="font-bold text-teal-500 text-5xl">Welcome to Our Store!</h1>
                        <p className="py-6 text-teal-700">
                            Find your favorites at the best price
                        </p>
                        <button className="btn bg-[#201235] text-white p-2 rounded-xl">Get Started</button>
                    </div>
                    <div className="hero-content flex-col lg:flex-row rounded-3xl">
                        <img
                            src="https://i.postimg.cc/rmy5XpB2/pngimg-com-iphone-12-PNG23.png"
                            className=" flex-1 rounded-lg shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}