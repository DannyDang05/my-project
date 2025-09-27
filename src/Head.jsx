import './header.css'
import image from './assets/react.svg'
function Header(){

    return (
        <div className='card'>
            <img src={image} className='img'></img>
            <h1 className='title-name'>Danny Dang</h1>
            <p className ="description"> I'm a senior student at SaiGon university</p>              
        </div>
    );
}
export default Header;