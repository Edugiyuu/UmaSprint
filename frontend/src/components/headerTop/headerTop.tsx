import './headerTop.css'
import HorseLogo from '../../assets/horseLogo.png'
import CustomLink from '../../utils/CustomLink'

const HeaderTop = () => {
  return (
    <div className='header'>
      <div className='headerContent'>
        <img src={HorseLogo} id='HorseLogo' />
        <CustomLink to="/" title="Home" className="headerLink" id="Home"/>
        <CustomLink to="/Horses" title="Horses" className="headerLink" id="Horses"/>
        <CustomLink to="/Skills" title="Skills" className="headerLink" id="Skills"/>
        <CustomLink to="/Guide" title="Guide" className="headerLink" id="Guide"/>
      </div>
      <div>
        <CustomLink to="/Login" title="Login" className="headerLink" id="Login"/>
      </div>
    </div>
  )
}

export default HeaderTop