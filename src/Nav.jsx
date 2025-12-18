import './App.css'
import { Link } from 'react-router-dom'

function Nav() {
    return (
        <nav>
            <ul className="nav">
                <li><Link to="/">news</Link></li>
                <li><Link to="/preview">fall/winter 2025 preview</Link></li>
                <li><Link to="/shop">shop</Link></li>
                <li><Link to="/about">about</Link></li>
            </ul>
        </nav>
    )
}
export default Nav