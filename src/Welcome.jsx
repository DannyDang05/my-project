function Welcome(props){
    if(props.isLogged){
        return <p> Welcome {props.username}</p>
    }
    else{
        return <p> Please log in to continue</p>
    }
}
export default Welcome