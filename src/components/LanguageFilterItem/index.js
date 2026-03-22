// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {itemDetails, changeLanguageFilter, isActive} = props
  const {id, language} = itemDetails
  const changeFilter = () => {
    changeLanguageFilter(id)
  }
  const highlight = isActive ? 'selected' : ''
  return (
    <button className="button" onClick={changeFilter}>
      <li className={`${highlight} each-filter-item`}>
        {language}
      </li>
    </button>
  )
}

export default LanguageFilterItem
