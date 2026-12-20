import React from 'react'
import { TbChevronsRight } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'

const RespNavigation = ({navState,setNavState}) => {

  const navigate = useNavigate()

  const handleLink = (path) => {
    setNavState(false)
    navigate(path)
  }

  return (
    <div className={`respNav ${navState ? 'open' : ''}`}>
      <button type="button" aria-label="Close menu" className="respNavToggleButton" onClick={()=>{setNavState(false)}}>
        <TbChevronsRight />
      </button>
    <div className="links">
      <button type="button" onClick={()=>handleLink("/")}>Home</button>
      <div aria-hidden="true">•</div>
      <button type="button" onClick={()=>handleLink("/work")}>Work</button>
      <div aria-hidden="true">•</div>
      <button type="button" onClick={()=>handleLink("/skills")}>Skills</button>
      <div aria-hidden="true">•</div>
      <button type="button" onClick={()=>handleLink("/about")}>About</button>
      <div aria-hidden="true">•</div>
      <button type="button" onClick={()=>handleLink("/contact")}>Contact</button>
      </div>
    </div>
  )
}

export default RespNavigation
