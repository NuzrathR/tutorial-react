function Card(props)
{

    return (
    <div>
        <div className='card'> 

        <img src = "https://www.online-image-editor.com/styles/2019/images/power_girl.png" />
        
        <h1> Hello {props.uni}</h1>

        <p> {props.para} </p>
        </div> 
        
    </div>
)

}

export default Card;