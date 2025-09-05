import {Component} from 'react'
import './index.css'

class PasswordItem extends Component {
  delete = () => {
    const {deleteFun, id} = this.props
    deleteFun(id)
  }

  render() {
    const {item, checkBoxStatus} = this.props
    const {
      id,
      domainName,
      userName,
      password,
      imageUrl,
      altText,
      passwordImageUrl,
      passwordsAltText,
      bgClass,
    } = item
    const first_char = domainName.slice(0, 1).toUpperCase()

    return (
      <li className="listItem">
        <h1 className={`char ${bgClass}`}>{first_char}</h1>
        <div className="userpass">
          <p className="domainName">{domainName}</p>
          <p className="userName">{userName}</p>
          {checkBoxStatus ? (
            <p className="password">{password}</p>
          ) : (
            <img
              className="starsImage"
              src={passwordImageUrl}
              alt={passwordsAltText}
            />
          )}
        </div>
        <button className="del-btn" onClick={this.delete}>
          <img className="delete-icon" src={imageUrl} alt={altText} />
        </button>
      </li>
    )
  }
}

export default PasswordItem

/*

*/
