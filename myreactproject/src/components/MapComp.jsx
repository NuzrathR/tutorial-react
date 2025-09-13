import React from 'react'

function MapComp() {

const data = [
  {
    title: "Frontend Development",
    subtitle: "HTML, CSS, JavaScript, React",
    para: "This is para one"

  },

  {
    title: "Backend Development",
    subtitle: "Node.js, Express, MongoDB",
    para: "This is para two"

  },

  {
    title: "Database Development",
    subtitle: "Sql",
    para: "This is para three"

  }


];

return (
    <div>

{data.map((value,i) => (
    <div className='card' key={1}> 

        <img src = "https://www.online-image-editor.com/styles/2019/images/power_girl.png" />
        
        <h1> {value.title}</h1>

        <p> {value.para} </p>
        </div> 


))}


    </div>
  )
}

export default MapComp