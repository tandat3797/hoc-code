import { useState, useEffect } from "react";
import axios from "axios";
import MenuLeftAcc from './MenuLeftAcc'

function Update() {
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);

    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        address: "",
        phone: "",
        password: "",
        avatar: ""
    });

    // lấy data localStorage
    useEffect(() => {

        let userData = localStorage.getItem("auth");

        if (userData) {

            const auth = JSON.parse(localStorage.getItem("auth"));
            
                setInputs({
                    name: auth.name,
                    email: auth.email,
                    address: auth.address,
                    phone: auth.phone,
                    password: "",
                    avatar: auth.avatar
                });
        }

    },[]);

    // handle input
    const handleInput = (e) => {

        const name = e.target.name;
        const value = e.target.value;

        setInputs((state) => ({
            ...state,
            [name]: value
        }));
    };

    // handle file
    const handleUserInputFile = (e) => {

        const file = e.target.files[0];

        if(!file) return;

        setFile(file);
    }

    // submit
    function handleSubmit(e) {
        e.preventDefault();

        let flag = true;
        let errorSubmit = {};

        // validate input
        if(inputs.name == "") {
            errorSubmit.name = "Vui lòng nhập tên";
            flag = false;
        }

        if(inputs.email == ""){
            errorSubmit.email = "Vui lòng nhập email";
            flag = false;
        }

        if (inputs.phone == "") {
            errorSubmit.phone = "Vui lòng nhập phone";
            flag = false;
        }

        if (inputs.address == "") {
            errorSubmit.address = "Vui lòng nhập address";
            flag = false;
        }

        
        if (file) {
            
            const validTypes = ["image/png", "image/jpeg", "image/jpg"];

            if (!validTypes.includes(file.type)) {
                errorSubmit.avatar = "File phải là png, jpg, jpeg";
                flag = false;
            }

            if (file.size > 1024 * 1024) {
                errorSubmit.avatar = "File quá lớn (tối đa 1MB)";
                flag = false;
            }
        }
        if (!flag) {
            setErrors(errorSubmit);
            return;
        }

            // clear error trước khi call API
        setErrors({});

        const token = localStorage.getItem("token");

        console.log("TOKEN:", token);
        const config ={
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                }
        }

        const auth = JSON.parse(localStorage.getItem("auth"));
        
        let userId = auth.id;
           
        const formData = new FormData();
 
        formData.append("name", inputs.name);
        formData.append("email", inputs.email);
        formData.append("phone", inputs.phone);
        formData.append("address", inputs.address);
        formData.append("password", inputs.password ? inputs.password :"");

        if (file) {
            formData.append("avatar", file);
        }

        axios.post(
            `http://localhost/laravel8/public/api/user/update/${userId}`,
            formData,config)
        
        .then((response) => {

            console.log(response.data);
            console.log("SUCCESS", response);

            if(response.data.errors){
                setErrors(response.data.errors);
            } else {
                alert("Update thành công");

                let updatedUser = response.data.Auth;

                // update localStorage
                localStorage.setItem(
                    "auth",
                    JSON.stringify(updatedUser)
                );

                
            }
        })
        .catch((error) => {
            if (error.response) {
                console.log("STATUS:", error.response.status);
                console.log("DATA:", error.response.data);
            } else {
                console.log(error.message);
            }
        });
    }
    return (
        <div className="col-sm-9">
                    <div className="signup-form">
                        <h2>New User Signup</h2>

                            <form onSubmit={handleSubmit}>

                                <input type="text"name="name"placeholder="Name"value={inputs.name}onChange={handleInput}/>
                                <p style={{ color: "red" }}>{errors.name}</p>

                                <input type="email"name="email"placeholder="Email"value={inputs.email}readOnly/>

                                <input type="text" name="address"placeholder="Address"value={inputs.address}onChange={handleInput}/>
                                <p style={{ color: "red" }}>{errors.address}</p>

                                <input type="text"name="phone"placeholder="Phone"value={inputs.phone}onChange={handleInput}/>
                                <p style={{ color: "red" }}>{errors.phone}</p>

                                <input type="password"name="password"placeholder="Thay đổi password nếu cần thiết" value={inputs.password}onChange={handleInput}/>


                                <input type="file"name="avatar" onChange={handleUserInputFile}/>
                                <p style={{ color: "red" }}>{errors.avatar}</p>

                                <button type="submit"className="btn btn-default">Signup</button>

                            </form>

                    </div>
        </div>
    );
}

export default Update;