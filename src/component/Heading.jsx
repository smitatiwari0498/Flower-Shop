import React from 'react'

const Heading = ({value}) => {
  return (
    <div className="text-center mb-8">
          <div className="flex justify-center items-center">
            <hr className="w-16 border-t border-gray-300 mx-2" />
            <h2 className="text-xl font-medium text-gray-800">
                🌸  {value}
            </h2>
            <hr className="w-15 border-t border-gray-300 mx-2" />
          </div>
        </div>
  )
}

export default Heading
