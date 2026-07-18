import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login () {
    const navigate = useNavigate(); 

    const [inputs, setInputs] = useState ({
        email: "",
        password: "",
        level: 0
    })
    const [errors, setErrors] = useState ({});
    const [checked, setChecked] = useState(false);


    function handleInput (e) {
        const name = e.target.name;
        const value = e.target.value;

        setInputs((state) => ({
            ...state,
            [name] : value
        }))

    }

    function handleCheckbox(e) {
        setChecked (e.target.checked);

        setErrors((state) => ({
            ...state,
            checkbox:""
        }))
    }
    function handleSubmit (e) {
        e.preventDefault();
        
        let flag = true;
        let errorSubmit = {};

        if (inputs.email == "") {
            errorSubmit.email = "Vui lòng nhập email";
            flag = false;
        }

        if (inputs.password == "") {
            errorSubmit.password = "Vui lòng nhập password";
            flag = false;
        }
        if (!checked){
            errorSubmit.checkbox = "Vui lòng tích chọn ô trống"
            flag = false;
        }
        
        setErrors(errorSubmit);

        if(flag) {

            const data = {
                email: inputs.email,
                password: inputs.password,
                level: 0
            }

            axios.post('http://localhost/laravel8/public/api/login', data)
            .then ((response) => {
                console.log(response.data)

                if(response.data.errors) {
                    setErrors(response.data.errors);

                } else {
                    let auth = response.data.Auth;
                    let token = response.data.token;
                    
                    localStorage.setItem("token", token);
                    localStorage.setItem("auth", JSON.stringify(auth));
                        
                    alert("Đăng nhập thành công")
                    navigate('/');
                } 
            })
            .catch(function(error) {console.log(error)})}
    }

    return (
        <div>
            <div className="col-sm-4 col-sm-offset-1">
                <div className="login-form">{/*login form*/}
                <h2>Login to your account</h2>
                <form onSubmit={handleSubmit}>

                    <input type="email" name="email"  placeholder="Email" value={inputs.email} onChange={handleInput}/>
                    {errors.email && <p className="error">{errors.email}</p>}

                    <input type="password" name="password"  placeholder="Password" value={inputs.password} onChange={handleInput}/>
                    {errors.password && <p className="error">{errors.password}</p>}
                    <span>
                        <input type="checkbox" className="checked" checked={checked} onChange={handleCheckbox}/> 
                        Keep me signed in
                    </span>
                    {errors.checkbox && <p className="error">{errors.checkbox}</p>}
            
                    <button type="submit" className="btn btn-default">Login</button>

                
                </form>
                </div>{/*/login form*/}
            </div>            

        </div>
    )
}

export default Login;