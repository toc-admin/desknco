
import { Link } from 'react-router-dom'


const Button = ({ text, to }) => {
  return (
    <Link to={to}>
    <button className="button-home">{text}</button>
</Link>
  )
}

export default Button
