import { Component } from "react";

class About extends Component{
  constructor(){
    super()
    
    this.state = {
      userInfo:{
       
      }
    }
  }
  componentDidMount(){
    const fetchGitData=async()=>{
      const data = await fetch('https://api.github.com/users/chaithrareddy47')
      const response = await data.json()
      // console.log(response);
      this.setState({
        userInfo:response,
      })
    }
    fetchGitData()
}

render(){
  const {name} = this.state.userInfo;
  return(
    <div>
      <h1>{name}</h1>
    </div>
  )
}
}

export default About