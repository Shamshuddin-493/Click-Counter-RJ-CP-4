import {component} from 'react'
import './index.css'

class ClickCounter extends component {
  state = {count: 0}

  onIncrement = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="counter">
        <h1 className="hd">
          The Button has been clicked <span className="value">${count}</span>{' '}
          times
        </h1>
        <p>Click the button to increase the count!</p>
        <button type="button">Click me!</button>
      </div>
    )
  }
}

export default ClickCounter
