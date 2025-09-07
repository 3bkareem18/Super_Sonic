import './Nav.css'
import { Link } from 'react-router-dom'

const Nav = ({Icon, title, path, onClick}) => {
  const content = (
    <>
      {Icon && <Icon className="icon" />}
      <h2>{title ? title : null}</h2>
    </>
  );

  return path ? (
  <Link to={path} className="nav">
    {content}
  </Link>
) : (
  <div className='nav' onClick={onClick}>
    {content}
  </div>
);

};

export default Nav


