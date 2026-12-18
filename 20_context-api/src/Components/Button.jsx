import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Button = () => {

    const [theme, setTheme] = useContext(ThemeDataContext);
        
    const changeTheme = ()=>{
        if(theme=="light"){
            setTheme("dark");
        }
        else return setTheme("light");
        
    }
    
  return (
    <div>
        <button
        onClick={changeTheme} 
        className='btn'>
        Change Theme
        </button>
    </div>
  )
}

export default Button