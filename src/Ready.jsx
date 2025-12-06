function Ready({ n_Of_Questions , dispatch }) {
    return (
        <div className="start">
            <h1>Welcome to React Quiz</h1>
            <h3>{n_Of_Questions} have Some questions to test your React knowledge</h3>
            <button className="btn btn-ui"  onClick={()=>dispatch({type:'active'})}>Start Quiz</button>
        </div>
    );
}

export default Ready;