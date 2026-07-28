import React, { useState } from 'react'
import Image from 'next/image'
import { FaGithub, FaExternalLinkAlt, FaInfoCircle, FaTimes, FaQrcode } from 'react-icons/fa'

interface Project {
  id: number;
  name: string;
  img: string;
  features: string;
  github: string;
  demo?: string;
  qrCodeImg?: string; // Added QR code image property
  aboutInstructions?: string[];
}

const projects: Project[] = [
  {
    id: 1,
    name: "WhatsApp AI Assistant",
    img: "/images/proj1.png",
    qrCodeImg: "/images/qr_connect.png", // Add your QR image path here
    features: "Built an AI-powered WhatsApp assistant using Twilio & Gemini API to handle automated customer support, inventory inquiries, and business logic.",
    github: "https://github.com/bhumikaa04/AI-Whatsapp-Assistant",
    demo: "https://ai-whatsapp-assistant-one.vercel.app/",
    aboutInstructions: [
      "📱 HOW TO CONNECT:",
      "1. Scan the Twilio Sandbox QR code below on your mobile device, or manually send a WhatsApp message to: +1 415 523 8886.",
      "2. Send the message code: `join square-tool` to officially join the testing sandbox session.",
      "3. Once connected, start chatting with the bot!",
      "",
      "🏪 LIVE DEMO BUSINESS PROFILE:",
      "• Business Name: Ink & Quill Stationery!!",
      "• Overview: A cozy, independent stationery shop offering products, services, and policies configured in the system backend.",
      "• Bot Capabilities: Warm greeting responses, professional tone, product catalog assistance, and policy automated queries in English."
    ]
  },
  {
    id: 2,
    name: "CoursePulse",
    img: "/images/proj2.png",
    features: "A distraction-free learning platform to share and store course materials efficiently.",
    github: "https://github.com/bhumikaa04/CoursePulse",
    demo: "https://github.com/bhumikaa04/CoursePulse"
  },
  {
    id: 3,
    name: "Dynamic Route Finder",
    img: "/images/proj5.png",
    features: "Java-based graph visualization application implementing Dijkstra’s, A*, BFS, and DFS algorithms for shortest-path computation",
    github: "https://github.com/bhumikaa04/Dynamic-Route-Finder",
    demo: "https://github.com/bhumikaa04/Dynamic-Route-Finder"
  },
  {
    id: 4,
    name: "CineVault",
    img: "/images/proj6.png",
    features: "A basic project made up of HTML, CSS, JavaScript where we fetch the movies from an api and show their details.",
    github: "https://github.com/bhumikaa04/CineVault-",
    demo: "https://github.com/bhumikaa04/CineVault-"
  },
];

const Projects = () => {
  const [activeInstructionModal, setActiveInstructionModal] = useState<Project | null>(null);

  return (
    <div id='works' className='pt-16 pb-16 bg-gradient-to-b from-[#0D0D1A] to-[#1a1a2e] relative'>
      <div className="w-[90%] sm:w-[80%] xl:w-[70%] mx-auto">
        <h1 className='text-center text-2xl md:text-3xl xl:text-4xl font-bold text-white'> 
          A small section of recent <br/> <span className='text-cyan-300'>projects!</span> 
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
          {projects.map((project) => (
            <div 
              data-aos='fade-up' 
              data-aos-anchor-placement='top-center' 
              data-aos-delay={project.id * 25} 
              key={project.id}
            >
              {/* Project Card Container */}
              <div className="bg-[#16163B]/60 backdrop-blur-sm rounded-2xl shadow-xl border border-[#2A2A52]/30 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 p-6 group flex flex-col justify-between h-full">
                
                <div>
                  {/* Image Container */}
                  <div className="relative overflow-hidden rounded-lg">
                    <Image 
                      src={project.img} 
                      alt={project.name} 
                      width={800} 
                      height={650} 
                      className='rounded-lg w-full h-48 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500'
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white/90 text-gray-900 p-3 rounded-full hover:bg-white transform hover:scale-110 transition-all duration-300 z-10"
                      >
                        <FaGithub className="w-6 h-6" />
                      </a>
                      {project.demo && (
                        <a 
                          href={project.demo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="bg-cyan-500 text-white p-3 rounded-full hover:bg-cyan-400 transform hover:scale-110 transition-all duration-300 z-10"
                        >
                          <FaExternalLinkAlt className="w-6 h-6" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-6">
                    <h2 className='text-xl sm:text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors duration-300'>
                      {project.name}
                    </h2>
                    <p className='pt-3 font-medium text-white/80 leading-relaxed text-sm sm:text-base'>
                      {project.features}
                    </p>
                  </div>
                </div>

                {/* Buttons Container */}
                <div className="flex flex-wrap items-center gap-3 mt-6 pt-3 border-t border-gray-800/60">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>Code</span>
                  </a>

                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                    >
                      <FaExternalLinkAlt className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {/* About / How to Use Button */}
                  {project.aboutInstructions && (
                    <button 
                      onClick={() => setActiveInstructionModal(project)}
                      className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-sm font-medium ml-auto"
                    >
                      <FaInfoCircle className="w-4 h-4" />
                      <span>How to Use</span>
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions Popup Modal */}
      {activeInstructionModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#16163B] border border-cyan-500/40 rounded-2xl max-w-lg w-full p-6 text-white shadow-2xl relative animate-fadeIn max-h-[85vh] flex flex-col">
            
            {/* Close Button */}
            <button 
              onClick={() => setActiveInstructionModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center space-x-3 mb-4 border-b border-gray-800 pb-3">
              <FaInfoCircle className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">
                How to Use {activeInstructionModal.name}
              </h3>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="space-y-3 my-2 overflow-y-auto pr-2 text-gray-300 text-sm leading-relaxed flex-1">
              
              {/* Optional QR Code Display */}
              {activeInstructionModal.qrCodeImg && (
                <div className="flex flex-col items-center justify-center p-4 bg-[#0D0D1A] rounded-xl border border-cyan-500/30 my-2">
                  <div className="flex items-center space-x-2 text-cyan-300 font-medium mb-3">
                    <FaQrcode className="w-5 h-5" />
                    <span>Scan to Join WhatsApp Sandbox</span>
                  </div>
                  <div className="p-2 bg-white rounded-lg shadow-md">
                    <Image 
                      src={activeInstructionModal.qrCodeImg} 
                      alt="WhatsApp Sandbox QR Code" 
                      width={200} 
                      height={200} 
                      className="rounded-md object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Instructions List */}
              {activeInstructionModal.aboutInstructions?.map((step, idx) => {
                if (step.startsWith("📱") || step.startsWith("🏪")) {
                  return (
                    <h4 key={idx} className="font-semibold text-cyan-300 pt-2 text-base">
                      {step}
                    </h4>
                  );
                }
                if (!step) return <div key={idx} className="h-1" />;
                return (
                  <p key={idx} className="bg-[#0D0D1A] p-3 rounded-lg border border-gray-800/80">
                    {step}
                  </p>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="mt-4 pt-3 border-t border-gray-800/80 flex justify-end">
              <button 
                onClick={() => setActiveInstructionModal(null)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-medium px-5 py-2 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default Projects