import React from 'react'
import PropTypes from 'prop-types'
import ReactDOM from 'react-dom/client'
import './index.css'
import { withPropTypes } from 'prop-types-hook'

const useHook = withPropTypes(
  ({ oneProp = { a: 1 }, twoProp = { b: 2 } } = {}) => {
    return React.useMemo(() => ({ ...oneProp, ...twoProp }), [oneProp, twoProp])
  },
  {
    oneProp: PropTypes.object,
    twoProp: PropTypes.object,
  }
)

function App() {
  const values = useHook()

  return (
    <div className="App">
      <p>{JSON.stringify(values)}</p>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
