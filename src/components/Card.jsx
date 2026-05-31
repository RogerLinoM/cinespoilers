const Card = ({ title }) => {
  return (
    <div>
      <header>
        {title}
      </header>
      <div>
        <p>Card body</p>
      </div>
      <footer>
        <p>Card footer</p>
      </footer>
    </div>
  )
}

export default Card