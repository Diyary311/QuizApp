import React from 'react'

function Progress({index,n_Of_Questions,points,Max_Points,answer}) {
  return (
    <header className='progress'>

        <progress max={n_Of_Questions} value={index + Number(answer !==null)}  />  {/* this progrees are used to progress bar*/}

        <p> Question  <strong>{index+1}</strong> /{n_Of_Questions} </p>


        <p>Points: <strong>{points}</strong> /{Max_Points}</p>
    </header>
  )
}

export default Progress