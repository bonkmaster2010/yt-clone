import SidebarBtn from "./Sidebar.btn";
import { sidebarPartSvgs } from "../../utils/svgs";
import '../../styles/Sidebar.css';

function SidebarPart(){  
    return (
       <div className="sidebar-part">
        {sidebarPartSvgs.map(s => (
            <SidebarBtn activeCheck={false} text={s.text} svgType={s.svgType} svgTypeActive={s.svgTypeActive} route={s.route}/>
        ))}
       </div>
    )
};
export default SidebarPart;