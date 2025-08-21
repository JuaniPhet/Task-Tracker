import PropTypes from 'prop-types'
import Button from './Button'

const Header = ({ title = 'Task Tracker (Default)' }) => {
  const onClick = () => {
        console.log('Button Clicked')
  }

  return (
    <header className='header'>
      <h1>{title}</h1>
      <Button color='green' text='Add Task' onClick={onClick} />
    </header>
  )
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
}

// CSS in Js
// const headingStyle = {
//   color: 'red',
//   backgroundColor: 'black',
//   textAlign: 'center',
// }

export default Header