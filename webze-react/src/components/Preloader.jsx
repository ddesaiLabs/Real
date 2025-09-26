import { useState, useEffect } from 'react'

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div id="preloader" className={`${!isLoading ? 'fadeOut' : ''}`}>
      <div className="loader"></div>
    </div>
  )
}

export default Preloader