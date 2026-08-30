import React from 'react'

const Card = ({ image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvxkN8C0AKf9X4glRboB1u-mKhgfJy1IInuCCi7gQwQA&s=10", position = "To be employed", tag1 = "Tag1", tag2 = "Tag2" }) => {
  return (
    <div className='flex flex-col sm:flex-row bg-white p-5 w-[200px] h-80 sm:w-[500px] sm:h-60 rounded-2xl items-center'>
      <img src={image} alt={position} className='h-40 w-[140px] object-cover rounded-xl' />
      <div className='flex flex-col sm:ml-3'>
        <div className='flex my-4 gap-2 text-white max-sm:justify-center'>
          <span className='px-3 py-1 bg-emerald-500 rounded-2xl'>{tag1}</span>
          <span className='px-3 py-1 bg-emerald-500 rounded-2xl'>{tag2}</span>
        </div>
        <h2 className='text-violet-950'>{position}</h2>
        <p className='mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
    </div>
  )
}

export default Card