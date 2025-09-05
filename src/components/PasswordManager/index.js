import {Component} from 'react'

import './index.css'

import {v4 as uuidv4} from 'uuid'

import PasswordItem from '../PasswordItem'

const PasswordsArray = []
const bgColorClasses = [
  'bgColor1',
  'bgColor2',
  'bgColor3',
  'bgColor4',
  'bgColor5',
  'bgColor6',
  'bgColor7',
  'bgColor8',
  'bgColor9',
  'bgColor10',
  'bgColor11',
]

class PasswordManager extends Component {
  state = {
    domainName: '',
    userName: '',
    password: '',
    intialArray: PasswordsArray,
    search: '',
    checkBoxStatus: false,
  }

  domain = event => {
    this.setState({domainName: event.target.value})
  }
  user = event => {
    this.setState({userName: event.target.value})
  }
  pass = event => {
    this.setState({password: event.target.value})
  }

  SearchPassword = event => {
    this.setState({search: event.target.value})
  }

  collectDetails = event => {
    event.preventDefault()
    const {domainName, userName, password} = this.state
    const randomNumber = Math.floor(Math.random() * bgColorClasses.length)
    const details = {
      id: uuidv4(),
      domainName,
      userName,
      password,
      imageUrl:
        'https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png',
      altText: 'delete',
      passwordImageUrl:
        'https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png',
      passwordsAltText: 'stars',
      bgClass: bgColorClasses[randomNumber],
    }
    this.setState(pre => ({
      intialArray: [...pre.intialArray, details],
      domainName: '',
      userName: '',
      password: '',
    }))
  }

  delete = id => {
    const {intialArray} = this.state
    const deletedData = intialArray.filter(eachItem => eachItem.id !== id)
    this.setState({intialArray: deletedData})
  }

  check = () => {
    this.setState(pre => ({
      checkBoxStatus: !pre.checkBoxStatus,
    }))
  }

  render() {
    const {intialArray, search, checkBoxStatus} = this.state
    const len = intialArray.length
    const updatedArrayOnSearch = intialArray.filter(eachItem =>
      eachItem.domainName
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase()),
    )
    return (
      <div className="bg-con">
        <img
          className="image"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
        />
        <div className="passwordCreation-con">
          <form className="passwords" onSubmit={this.collectDetails}>
            <h1 className="appPass-head">Add new Passwords</h1>
            <div className="inputBox-con-1">
              <img
                className="wesiteLogos"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
              />
              <hr />
              <input
                className="inputBox"
                type="text"
                placeholder="gmail.com"
                onChange={this.domain}
                value={this.state.domainName}
              />
            </div>

            <div className="inputBox-con-1">
              <img
                className="wesiteLogos"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
              />
              <hr />
              <input
                className="inputBox"
                type="text"
                placeholder="Username"
                onChange={this.user}
                value={this.state.userName}
              />
            </div>

            <div className="inputBox-con-1">
              <img
                className="wesiteLogos"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
              />
              <hr />
              <input
                className="inputBox"
                type="password"
                placeholder="Password"
                onChange={this.pass}
                value={this.state.password}
              />
            </div>
            <button className="btn">Add</button>
          </form>
          <img
            className="passMan-logo"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
          />
        </div>
        <div className="passwordsDisplay-con">
          <div className="passwordlenSearch">
            <h1 className="yourPass-head">
              Your Passwords{' '}
              <span className="count">{updatedArrayOnSearch.length}</span>
            </h1>
            <div className="inputBox-con-2">
              <img
                className="search-icon"
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <hr />
              <input
                className="inputBox"
                type="search"
                placeholder="Search"
                onChange={this.SearchPassword}
              />
            </div>
          </div>
          <hr className="line" />
          <div className="checkBox-con">
            <input
              type="checkbox"
              className="checkBox"
              id="checkBox"
              onClick={this.check}
              checked={checkBoxStatus}
            />
            <label for="checkBox" className="label">
              Show Passwords
            </label>
          </div>
          {len === 0 ? (
            <ul className="mava">
              <li>
                <img
                  className="len-image"
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                />
              </li>
            </ul>
          ) : (
            <ul className="un-list">
              {updatedArrayOnSearch.map(eachItem => (
                <PasswordItem
                  item={eachItem}
                  key={eachItem.id}
                  deleteFun={this.delete}
                  id={eachItem.id}
                  checkBoxStatus={checkBoxStatus}
                />
              ))}
            </ul>
          )}
        </div>
        <h1 className="space">vijay</h1>
      </div>
    )
  }
}

export default PasswordManager
