import { useState } from "react";
import axios from "axios";

function Register() {
    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        level: 0
    });

    const [errors1, setErrors1] = useState({});
    const [file, setFile] = useState(null);
    const [avatar, setAvatar] = useState("");

    function handleInput(e) {
        const name = e.target.name;
        const value = e.target.value;

        setInputs((state) => ({
            ...state,
            [name]: value
        }));
    }

    function handleUserInputFile(e) {
        const file = e.target.files[0];
        
        if(!file) return;

        let reader = new FileReader();

        reader.onload = (event) => {
            setAvatar(event.target.result); // base64
            setFile(file); // file gốc để check
        };

        reader.readAsDataURL(file);
    }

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

        if(inputs.password == ""){
            errorSubmit.password = "Vui lòng nhập password";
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

        // validate file
        if (!file) {
            errorSubmit.avatar = "Vui lòng chọn file";
            flag = false;
        } else {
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
            setErrors1(errorSubmit);
            return;
        }

        // clear error trước khi call API
        setErrors1({});

        const data = {
            name: inputs.name,
            email: inputs.email,
            password: inputs.password,
            phone: inputs.phone,
            address: inputs.address,
            avatar: avatar, // base64
            level: 0
        }

        axios.post("http://localhost/laravel8/public/api/register", data)
        .then((response) => {
            console.log(response.data);

            if(response.data.errors){
                setErrors1(response.data.errors);
            } else {
                alert("Đăng ký thành công")
                console.log(response.data);
            }
        })
        .catch((err) => {
            console.log(err);
            if (err.response && err.response.data.errors) {

                setErrors1(err.response.data.errors);

            }
        });
    }

    return (
        <div className="col-sm-4">
            <div className="signup-form">
                <h2>New User Signup!</h2>

                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Name" name="name" onChange={handleInput} />
                    <p style={{ color: "red" }}>{errors1.name}</p>

                    <input type="email" placeholder="Email" name="email" onChange={handleInput} />
                    <p style={{ color: "red" }}>{errors1.email}</p>

                    <input type="password" placeholder="Password" name="password" onChange={handleInput}/>
                    <p style={{ color: "red" }}>{errors1.password}</p>

                    <input type="text" placeholder="Phone" name="phone" onChange={handleInput}/>
                    <p style={{ color: "red" }}>{errors1.phone}</p>

                    <input type="text" placeholder="Address" name="address" onChange={handleInput} />
                    <p style={{ color: "red" }}>{errors1.address}</p>

                    <input type="file" name="avatar" onChange={handleUserInputFile}/>
                    <p style={{ color: "red" }}>{errors1.avatar}</p>

                    <button type="submit" className="btn btn-default">Sign up</button>
                </form>
            </div>
        </div>
    )
}

export default Register;