import Sidebar from './Sidebar';
import SidebarPart from './SC/SIdebarPart';import Navbar from './Navbar';
import useMainStore from '../states/MainStore.store';
import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/layouts.css';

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

        <div style={{display: 'flex', width: '100%'}} className='content'>
        <SidebarPart/>
        <Outlet/>
        </div>
        </>
    )
};
export default DesktopLayout;