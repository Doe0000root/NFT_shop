import React,{Component} from "react";

export default class User extends Component{
    render(){
        const {name,age,position} = this.props.user;
        return(
            <div className="user">
                <span>{name}</span>
                <span>Age {age}</span>
                <span>Position {position}</span>
                <label htmlFor="">
                    have car
                </label>
                <button></button>
                </div>
        )
    }
}