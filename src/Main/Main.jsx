import { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';
// import Header from '../Components/HeaderTemplate/Header'
import './Main.css';
import Content from '../Content/Content';
import { Outlet } from "react-router-dom";


const Main = () => {
    
    const {DarkTheme} = useContext (ThemeContext) ;

  return (
    <div className={`main ${DarkTheme && "dark"}`}>
        {/* <Header /> */}
        <Content />
        </div>
  )
}

export default Main