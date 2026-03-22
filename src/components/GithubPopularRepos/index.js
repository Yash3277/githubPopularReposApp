const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

// Write your code here
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import Loader from 'react-loader-spinner'
import {Component} from 'react'
import './index.css'

class GithubPopoularRepos extends Component {
  state = {
    repositoryitemsList: [],
    activeLanguageItemId: languageFiltersData[0].id,
    isLoading: true,
    isFailure: false,
  }
  componentDidMount() {
    this.getTheInitialData()
  }
  getTheInitialData = async () => {
    const {activeLanguageItemId} = this.state
    const url = `https://apis.ccbp.in/popular-repos?language=${activeLanguageItemId}`
    // const options = {
    //   method: 'GET',
    // }
    const response = await fetch(url)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.popular_repos.map(eachdata => ({
        name: eachdata.name,
        id: eachdata.id,
        issuesCount: eachdata.issues_count,
        forksCount: eachdata.forks_count,
        starsCount: eachdata.stars_count,
        avatarUrl: eachdata.avatar_url,
      }))
      this.setState({repositoryitemsList: updatedData, isLoading: false})
    } else {
      this.setState({isFailure: true, isLoading: false})
    }
  }
  changeLanguageFilter = id => {
    this.setState(
      {activeLanguageItemId: id, isLoading: true},
      this.getTheInitialData,
    )
  }
  renderFailureDetails = () => {
    return (
      <>
        <img
          src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
          alt="failure view"
          className="failure-image"
        />
        <h1 className="failure">Something Went Wrong</h1>
      </>
    )
  }
  renderLanguageFilterData = () => {
    const {activeLanguageItemId} = this.state
    return (
      <>
        {languageFiltersData.map(eachdata => (
          <LanguageFilterItem
            itemDetails={eachdata}
            key={eachdata.id}
            changeLanguageFilter={this.changeLanguageFilter}
            isActive={activeLanguageItemId === eachdata.id}
          />
        ))}
      </>
    )
  }
  renderRepositoryItem = () => {
    const {repositoryitemsList} = this.state
    return (
      <>
        {repositoryitemsList.map(eachitem => (
          <RepositoryItem itemDetails={eachitem} key={eachitem.id} />
        ))}
      </>
    )
  }
  render() {
    const {isLoading, isFailure} = this.state
    const failOrSuccessContainer = (
      <>
        {isFailure ? (
          <div className="fail-container">{this.renderFailureDetails()}</div>
        ) : (
          <ul className="repos-container">{this.renderRepositoryItem()}</ul>
        )}
      </>
    )
    return (
      <div className="bg-container">
        <h1 className="main-heading">Popular</h1>
        <ul className="language-filter-container">
          {this.renderLanguageFilterData()}
        </ul>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
          </div>
        ) : (
          failOrSuccessContainer
        )}
      </div>
    )
  }
}
export default GithubPopoularRepos
