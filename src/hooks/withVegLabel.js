const withVegLabel = (WrappedComponent)=>{
    // console.log(WrappedComponent);
    
return(props)=>{
    // console.log(props);
    
    return(
        <div>
            <span>🟢VEG</span>
            <WrappedComponent {...props}/>
        </div>
    )
}
}

export default withVegLabel