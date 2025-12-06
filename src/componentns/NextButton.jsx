import React from 'react'

function NextButton({ dispatch, answer, index, n_Of_Questions }) {
  if (answer === null) {
    return null
  }

  // Check if this is the last question
  const isLastQuestion = index === n_Of_Questions - 1;

  return (
    <button
      className='btn btn-ui'
      onClick={() => dispatch({ type: isLastQuestion ? 'finish' : 'next' })}
    >
      {isLastQuestion ? 'Finish' : 'Next'}
    </button>
  )
}

export default NextButton