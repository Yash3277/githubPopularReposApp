// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {itemDetails} = props
  const {name, starsCount, forksCount, issuesCount, avatarUrl} = itemDetails
  return (
    <li className="each-repo-item">
      <img src={`${avatarUrl}`} alt={`${name}`} className="card-image" />
      <h1 className="card-heading">{name}</h1>
      <div className="count-container">
        <div className="each-count-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
            alt="stars"
            className="icons"
          />
          <p className="count">{starsCount} stars</p>
        </div>
        <div className="each-count-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
            alt="forks"
            className="icons"
          />
          <p className="count">{forksCount} forks</p>
        </div>
        <div className="each-count-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
            alt="open issues"
            className="icons"
          />
          <p className="count">{issuesCount} open issues</p>
        </div>
      </div>
    </li>
  )
}

export default RepositoryItem
