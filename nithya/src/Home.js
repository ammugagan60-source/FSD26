import {useState} from 'react';
import './App.css';
export default function Home(){
    const [name,setName]=useState('');
    const [password, setPassword] = useState('');
    const [submit, setSubmit] = useState(false);

    const handleName=(e)=>{
        setName(e.target.value);
    };
    const handlePassword=(e)=>{
        setPassword(e.target.value);
    };
    const handleSubmit=(e)=>{
        e.preventDefault();
        setSubmit(true);
    };
    const Success=()=>{
        if (submit)
            return(
        <div>
            <h1>User submitted successfully</h1>
            
        </div>
        );

    };
    return(
        <div> <form>
            <fieldset>
                <h1> Login page</h1>
                Name: <input type="text" value={name} onChange={handleName}/><br></br>
                Password: <input type="password" value={password} onChange={handlePassword}/><br></br>
                <button type="submit" onClick={handleSubmit}>Submit</button>
                
                </fieldset>
                </form>
                {Success()}</div>
    );

}