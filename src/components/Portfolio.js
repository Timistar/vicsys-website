import React from 'react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
    return (
        <>
            <div className="my-4 py-4" id='portfolio'>
                <h2 className="my-2 text-center text-3xl text-blue-900 uppercase font-bold">Products & Solutions</h2>
                <div className='flex justify-center'>
                    <div className='w-24 border-b-4 border-blue-900 mb-8'></div>
                </div>

                <div className="px-4" data-aos="fade-down" data-aos-delay="600">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">  

                        {/* Business Management System */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">Business Management System</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    A robust and scalable system that streamlines business operations, increases efficiency, and drives growth. 
                                    Includes employee management, finance control, cloud access, and more.
                                </p>
                                <div className="flex justify-center my-4">
                                    <Link to="/get-demo" className="text-white bg-blue-900 hover:bg-blue-800 inline-flex items-center justify-center w-full px-6 py-3 text-lg shadow-xl rounded-xl">
                                        Schedule Demo
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* School Management Portal */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">School Management Portal</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    A complete solution for schools to manage enrollment, attendance, grades, schedules, and communication 
                                    between teachers, parents, and students — all in one platform.
                                </p>
                                <div className="flex justify-center my-4">
                                    <Link to="/get-demo" className="text-white bg-blue-900 hover:bg-blue-800 inline-flex items-center justify-center w-full px-6 py-3 text-lg shadow-xl rounded-xl">
                                        Schedule Demo
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Payroll Management System */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">Payroll Management System</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    Automates employee salary processing with accuracy and speed. Reduces errors, saves time, and integrates 
                                    with existing management systems using APIs.
                                </p>
                                <div className="flex justify-center my-4">
                                    <Link to="/get-demo" className="text-white bg-blue-900 hover:bg-blue-800 inline-flex items-center justify-center w-full px-6 py-3 text-lg shadow-xl rounded-xl">
                                        Schedule Demo
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Event Management System */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">Event Management System</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    Manage weddings, burials, corporate events, and more with a customizable platform. Streamlines 
                                    planning and ensures smooth event execution.
                                </p>
                                <div className="flex justify-center my-4">
                                    <Link to="/get-demo" className="text-white bg-blue-900 hover:bg-blue-800 inline-flex items-center justify-center w-full px-6 py-3 text-lg shadow-xl rounded-xl">
                                        Schedule Demo
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* CCTV Solutions */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">CCTV & Surveillance</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    Professional CCTV installations to monitor, protect, and secure your business or home. We provide modern 
                                    IP cameras, remote viewing, and scalable surveillance solutions.
                                </p>
                            </div>
                        </div>

                        {/* Access Control & Time Attendance */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">Access Control & Time Attendance</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    Secure your facilities with biometric access control and employee time attendance systems. Improve efficiency, 
                                    monitor staff, and ensure workplace security.
                                </p>
                            </div>
                        </div>

                        {/* Web & Mobile Applications */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">Web & Mobile Applications</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    We design and build bespoke web and mobile applications tailored for businesses, institutions, and SMEs. 
                                    Scalable, secure, and user-friendly solutions that power your business.
                                </p>
                            </div>
                        </div>

                        {/* Retail Management System */}
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                            <div className="m-2 text-justify text-sm">
                                <h4 className="font-semibold my-4 text-lg md:text-2xl text-center mb-4">Retail Management System (RMS)</h4>
                                <p className="text-md font-medium leading-5 h-auto md:h-48">
                                    A complete RMS that helps retail businesses track sales, manage inventory, and optimize operations. 
                                    Designed to improve efficiency and profitability.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Portfolio;
