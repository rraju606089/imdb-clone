import React from 'react'

function Pagination({handlePrev , handleNext , pageNo}) {
  return (
    <div className='bg-gray-400 p-4 mt-8 flex justify-center '>
        <div onClick={handlePrev} className='px-8 '><i class="fa-solid fa-caret-left cursor-pointer"></i></div>
        <div className='font-bold'>{pageNo}</div>
        <div onClick={handleNext} className='px-8'><i class="fa-solid fa-caret-right cursor-pointer"></i></div>
    </div>
  )
}

export default Pagination