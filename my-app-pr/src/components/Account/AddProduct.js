import { useState, useEffect } from "react";
import axios from "axios";

function AddProduct() {
    
    const [errors, setErrors] = useState({});
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([])
    const [file, setFile] = useState([]);

    const [inputs, setInputs] = useState({
        name: "",
        price:"",
        category:"",
        brand:"",
        status:"1",
        sale:"0",
        company:"",
        detail:"",
    });

    useEffect(() => {

        axios
            .get("http://localhost/laravel8/public/api/category-brand")
            .then((res) => {
                setCategories(res.data.category);
                setBrands(res.data.brand);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);
    // handle input
    const handleInput = (e) => {

        const name = e.target.name;
        const value = e.target.value;

        setInputs((state) => ({
            ...state,
            [name]: value
        }));
    };

    const handleFile = (e) => {
        
        const selectedFiles = Array.from(e.target.files);

        let error = {};
        let flag = true;

        // toi da 3 hinh anh
        if(selectedFiles.length > 3){
            error.image = "Chỉ upload tối đa 3 hình ảnh";
            flag = false;
        }
        const validTypes = ["image/png", "image/jpeg", "image/jpg"]

        selectedFiles.forEach((file) => {

            //check type
            if (!validTypes.includes(file.type)) {
                
                error.image = "File phải là jpg, jpeg hoặc png";
                flag = false;
            }

            // check size < 1MB
            if(file.size > 1024*1024) {
                
                error.image = "File không được lớn hơn 1MB";
                flag = false;
            }    
        });

        if (!flag) {

            setErrors(error);
            return;
        }
        setErrors({});
        setFile(selectedFiles)

    }
    // submit
    function handleSubmit(e){
        e.preventDefault();

        let flag = true;
        let errorSubmit = {};

        // validate input
        if(inputs.name == "") {
            errorSubmit.name = "Vui lòng nhập tên";
            flag = false;
        }

        if(inputs.price == ""){
            errorSubmit.price = "Vui lòng nhập price";
            flag = false;
        }
        if(inputs.category == ""){
            errorSubmit.category = "Vui lòng chọn category";
            flag = false;
        }
        if(inputs.brand == ""){
            errorSubmit.brand = "Vui lòng chọn brand";
            flag = false;
        }

        if(inputs.company ==""){
            errorSubmit.company = "Vui lòng chọn company";
            flag = false;
        }
        // status = sale thì sale > 0
        if(inputs.status == "0" && inputs.sale ==""){
            errorSubmit.sale = "Vui lòng chọn sale";
            flag = false;
        }

        if (!flag) {
            setErrors(errorSubmit);
            return;
        }

        // clear error trước khi call API
        setErrors({});

        const token = localStorage.getItem("token");
        const config ={
            headers: {
                Authorization: "Bearer " + token,
                Accept: "application/json",

            }
        }
        const formData = new FormData();
 
        formData.append("name", inputs.name);
        formData.append("price", inputs.price);
        formData.append("category", inputs.category);
        formData.append("brand", inputs.brand);
        formData.append("status", inputs.status);
        formData.append("sale", inputs.sale);
        formData.append("company", inputs.company);
        formData.append("detail", inputs.detail);

        
        file.forEach((item) => {
            formData.append("file[]", item);
        });

        axios.post(
            "http://localhost/laravel8/public/api/user/product/add",
            formData,config)
        
        .then((response) => {

            console.log(response.data);

            if(response.data.errors){
                setErrors(response.data.errors);
            } else {
                alert("Create product thành công");                
            }
        })
        .catch((err) => {

                console.log(err);

                if (err.response) {

                    console.log(err.response.data);
                }
        });
    }
    return (
        <div className="col-sm-9">
            <div className="signup-form">
                <h2> Create product!</h2>

                <form onSubmit={handleSubmit}>

                                <input type="text"name="name"placeholder="Name"value={inputs.name}onChange={handleInput}/>
                                <p style={{ color: "red" }}>{errors.name}</p>

                                <input type="number"name="price"placeholder="Price"value={inputs.price}onChange={handleInput}/>
                                <p style={{ color: "red" }}>{errors.price}</p>

                                <select name="category"value={inputs.category}onChange={handleInput}>
                                
                                <option value="">Please choose Category</option>
                                {categories.map((item)=>(
                                    <option key={item.id} value={item.id}>
                                        {item.category}                                     
                                    </option>
                                ))}
                                </select>
                                <p style={{ color: "red" }}>{errors.category}</p>

                                <select name="brand" value={inputs.brand} onChange={handleInput}>
                                    <option value="">Please choose Brand</option>
                                    {brands.map((item)=>(
                                        <option key={item.id} value={item.id}>
                                            {item.brand}
                                        </option>
                                    ))}
                                </select>
                                <p style={{ color: "red" }}>{errors.brand}</p>

                                <select name="status" value={inputs.status} onChange={handleInput}>
                                    <option value="1"> 
                                        New
                                    </option>
                                    <option value="0"> 
                                        Sale
                                    </option>
                                </select>
                                {inputs.status == "0" && (
                                    <>
                                        <input type="number" name="sale"placeholder="Sale %" value={inputs.sale}onChange={handleInput}/>
                                        <p style={{ color: "red" }}> {errors.sale}</p>
                                    </>
                                )}

                                <input type="text"name="company"placeholder="Company"value={inputs.company}onChange={handleInput}/>
                                <p style={{ color: "red" }}>{errors.company}</p>

                                <input name="detail"placeholder="Detail"value={inputs.detail}onChange={handleInput}/>

                                <input type="file"multiple onChange={handleFile}/>
                                <p style={{ color: "red" }}>{errors.image}</p>

                                <button type="submit"className="btn btn-default">Signup</button>

                </form>

            </div>
        </div>
    );
}

export default AddProduct;