
import { useState, memo } from "react"

const Hero = ({ title = 'default value', test: Function }) => {

  const [count, setCount] = useState(10)

  const handleCount = () => {
    setCount((prevCount) => prevCount + 1)
  }

  console.log('render------')

  return (
    <>
        <div>{title}</div>
        <div>
          Count: {count}
        </div>
        <button onClick={handleCount}>
          Inc Count
        </button>
    </>    

  )
}

export default memo(Hero)