import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import '../styles/layouts.css';
import useMainStore from '../states/MainStore.store';
import { useEffect } from 'react';
import Sidebar from './Sidebar';
import SidebarPart from './SC/SIdebarPart';

function DesktopLayout(){

  const { setIsMobile } = useMainStore();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 660);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, [setIsMobile]);
  
    return (
        <>
        <Sidebar/>
        <Navbar/>

        <div style={{display: 'flex'}} className='content'>
        <SidebarPart/>
        <Outlet/>
        </div>
        </>
    )
};
export default DesktopLayout;