import React from 'react'
import { AiToolsData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"

const AiTools = () => {
  const navigate = useNavigate()
  const { user } = useUser()

  return (
    <div className='px-4 sm:px-20 my-24'>
      <div className="text-center">
        <h2 className='text-slate-700 text-4xl sm:text-5xl font-bold'>Powerful AI Tools</h2>
        <p className='text-gray-500 max-w-xl mx-auto mt-2 text-base sm:text-lg'>
          Everything you need to create, enhance, and optimize your content with cutting-edge AI technology
        </p>
      </div>

      {/* Cards Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  mt-16 place-items-center'>
        {AiToolsData.map((tool, index) => (
          <div key={index} onClick={() => user && navigate(tool.path)} className="cursor-pointer">
            <CardContainer className="inter-var">
              <CardBody className=" h-72 rounded-xl p-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] shadow-sm hover:shadow-lg transition-shadow">
                <tool.Icon
                  className='size-12 p-3 text-white rounded-xl mb-4'
                  style={{
                    background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`,
                  }}
                />

                <CardItem
                  translateZ="50"
                  className="text-2xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  {tool.title}
                </CardItem>

                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-base text-gray-500 dark:text-gray-300 leading-snug "
                >
                  {tool.description}
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AiTools
