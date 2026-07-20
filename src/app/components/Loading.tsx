import React from 'react'
import Image from 'next/image';

const Loading = () => {
  return (
    <div className='flex items-center justify-center h-screen'>
      <Image className='text-white'
        src={"/3-loading-black.svg"}
        alt='Loading'
        width={100}
        height={100}></Image>
    </div>
  )
}

export default Loading