/*
 * Copyright (c) 2020-26 Prolincur Technologies LLP.
 * All Rights Reserved.
 */

import React from 'react'
import PropTypes from 'prop-types'

// Wrapper
const withPropTypes = (hook, propTypes) => {
  if (process.env.NODE_ENV === 'production') return hook

  // eslint-disable-next-line react/forbid-foreign-prop-types
  const resolved = propTypes ?? hook.propTypes ?? {}
  const { name = '' } = hook

  return (props = {}) => {
    React.useEffect(() => {
      PropTypes.checkPropTypes(resolved, props, 'prop', name)
    }, [props])

    return hook(props)
  }
}

export { withPropTypes }
