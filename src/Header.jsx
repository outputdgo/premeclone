import logo from './assets/logo-12.svg'
const date = new Date().toLocaleDateString()
const time = new Date().toLocaleTimeString()

function Header() {
    return (
        <header>
            <img src={logo} alt="Logo" style={{ width: '150px' }} />
            <p>{date} {time} Glasgow, MO</p>
        </header>
    )
}
export default Header