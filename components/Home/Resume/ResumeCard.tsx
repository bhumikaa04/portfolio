import React from 'react'
import { IconType } from 'react-icons'

interface ResumeCardProps {
    role: string; 
    Icon: IconType; 
    date?: string; 
    description: string; 
}

const ResumeCard = ({Icon, role, date, description}: ResumeCardProps) => {
  return (
    <div className='mb-6'>
      <div className="flex items-start space-x-4 sm:space-x-6 bg-blue-950/20 hover:bg-blue-950/30 border border-blue-900/30 hover:border-cyan-400/40 transition-all duration-300 p-5 sm:p-6 rounded-xl shadow-lg">
        <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 bg-blue-950 rounded-lg text-cyan-300">
            <Icon className='w-6 h-6 sm:w-8 sm:h-8' />
        </div>
        <div className="flex-1 min-w-0">
            {date && (
              <span className='inline-block mb-2 px-3 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/50 text-xs sm:text-sm font-medium'>
                {date}
              </span>
            )}
            <h3 className="text-gray-100 text-lg sm:text-xl font-semibold leading-snug">{role}</h3>
            <p className='text-gray-300 text-sm sm:text-base pt-2 leading-relaxed'>{description}</p>
        </div>
      </div>
    </div>
  )
}

export default ResumeCard