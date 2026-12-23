import type React from "react"
import './../App.css'


type prop1 = {
     children : React.ReactNode
}



function Fu_boxcomp(propsat: prop1) {
  return (
    <article className="Cl_1">
        {propsat.children}
      
      this is box
      the app is in developping yet
    </article>
  )
}


export default Fu_boxcomp