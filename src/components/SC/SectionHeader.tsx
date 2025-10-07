import Svg from "../../utils/extra/Svg";
import '../../styles/extras.css';

function SectionHeader({ text, icon, svg }: any){

    return (
        <div className="section-header-cont">
           <div className="section-header-wrapper">
            {svg ?
            <div className="section-header-icon svg">
              <Svg type={svg}/>
             </div>

              :
              <div
               className="section-header-icon"
               style={{ backgroundImage: `url(${icon})` }}
               />
            }

            <h3 className="section-header">{text}</h3>
            </div>

            <p className="video-card-options">
            <Svg type="video-options" />
            </p>
        </div>
    )
}
export default SectionHeader;