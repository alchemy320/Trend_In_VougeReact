import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotAuthorized = () => {
  const navigate = useNavigate()
  return (
    <div className='min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6'>
      <h1 className='text-9xl font-extrabold text-red-600 leading-none'>403</h1>
      <div className='w-16 h-1 bg-red-500 mx-auto my-4 rounded-full'></div>
      <h2 className='text-2xl font-bold text-gray-800 mb-2'>Access Denied</h2>
      <p className='text-gray-500 mb-8'>You don't have permission to view this page.</p>

      <div className='flex items-center justify-center gap-3'>
        <button
          onClick={() => navigate(-1)}
          className='px-5 py-2 rounded-lg border border-gray-300 text-gray-600
          hover:bg-gray-200 transition text-sm'
        >
          ← Go Back
        </button>
        <button
          onClick={() => navigate('/')}
          className='px-5 py-2 rounded-lg bg-red-600 text-white
          hover:bg-red-700 transition text-sm'
        >
          Go Home
        </button>
      </div>
    </div>
  )
}

export default NotAuthorized;