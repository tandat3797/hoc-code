import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EditProduct() {
    const { id } = useParams();

    const [errors, setErrors] = useState({});
    const [array, setArray] = useState([]);
    const [brands, setBrands] = useState([]);

    const [file, setFile] = useState([]);
    const [oldImages, setOldImages] = useState([]);
    const [avatarCheckBox, setAvatarCheckBox] = useState([]);
    const [userId, setUserId] = useState("");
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

    // lấy data localStorage
    useEffect(() => {
        

        const token = localStorage.getItem("token");

        const config = {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        };
        axios.get(
            `http://localhost/laravel8/public/api/user/product/${id}`,config)

        .then((res) =>{

            const product = res.data.data;
            setUserId(product.id_user);

                setInputs({
                    name: product.name,
                    price: product.price,
                    category: product.id_category,
                    brand: product.id_brand,
                    status: product.status,
                    sale: product.sale,
                    company: product.company,
                    detail: product.detail
            });
            if (product.image) {
                const images = Array.isArray(product.image) 
                    ? product.image
                    : [product.image];
                setOldImages(images.map(img => ({ 
                    name: img, 
                    checked: false 
                })));
            }

        })
        .catch((err) => {
            console.log(err);
        });
        // lấy category
        axios
            .get(
                "http://localhost/laravel8/public/api/category-brand",
                config
            )
            .then((res) => {
                setArray(res.data.category);
                setBrands(res.data.brand);
            })
            .catch((err) => {
                console.log(err);
            });        
    },[id]);

    // handle input
    const handleInput = (e) => {

        const name = e.target.name;
        const value = e.target.value;

        setInputs((state) => ({
            ...state,
            [name]: value
        }));
    };

    const handleOldImage = (e) => {
        const { value, checked } = e.target;
        
        // console.log("value:", value);
        console.log("checked:", checked);
        console.log("avatarCheckBox",avatarCheckBox)

        if (checked) {
            // thêm tên hình vào mảng
            setAvatarCheckBox(avatarCheckBox => [
                ...avatarCheckBox,
                value
            ]);
    
        } else {
            // bỏ check thì xóa khỏi mảng
            // setAvatarCheckBox(oldArray =>
            // console.log("avatarCheckBox:", avatarCheckBox);

            let x =  avatarCheckBox.filter(item => item !== value)
            // console.log(x)
            setAvatarCheckBox(x)
            
            // );
    // [1,2,3]
    // 3
    // => [1,2]
        }

        // cập nhật trạng thái checked của ảnh
        setOldImages(oldArray =>
            oldArray.map(item =>
                item.name == value
                    ? { ...item, checked: checked }
                    : item
            )
        );
    };

    const handleFile = (e) => {
        
        const selectedFiles = Array.from(e.target.files);

        let error = {};
        let flag = true;

        const remainOldImages = oldImages.filter(
            (item) => !item.checked
        ).length;

        const totalImages = remainOldImages + selectedFiles.length;

        if (totalImages > 3) {
            setErrors({
                image: "Tổng số ảnh sau khi cập nhật không được vượt quá 3",
            });
            return;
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

    function handleSubmit(e) {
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

        if (inputs.category == "") {
            errorSubmit.category = "Vui lòng nhập category";
            flag = false;
        }

        if (inputs.brand == "") {
            errorSubmit.brand = "Vui lòng nhập brand";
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
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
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

        avatarCheckBox.forEach((item) => {
            formData.append("avatarCheckBox[]", item);
        });

        axios.post(
            `http://localhost/laravel8/public/api/user/product/update/${id}`,
            formData,config)
        
        .then((response) => {

            console.log(response.data);
                       
            if(response.data.errors){
                setErrors(response.data.errors);
            } else {
                alert("Cập nhật thành công");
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
                        <h2>Edit Product !</h2>

                            <form onSubmit={handleSubmit}>

                                            <input type="text"name="name"placeholder="Name"value={inputs.name}onChange={handleInput}/>
                                            <p style={{ color: "red" }}>{errors.name}</p>

                                            <input type="price"name="price"placeholder="Price"value={inputs.price}onChange={handleInput}/>
                                            <p style={{ color: "red" }}>{errors.price}</p>

                                            <select
                                                name="category"
                                                value={inputs.category}
                                                onChange={handleInput}
                                            >
                                                <option value="">Please choose Category</option>

                                                {array.map((item) => (
                                                    <option
                                                        key={item.id}
                                                        value={String(item.id)}
                                                    >
                                                        {item.category}
                                                    </option>
                                                ))}
                                            </select>
                                            <p style={{ color: "red" }}>{errors.category}</p>

                                            <select
                                                name="brand"
                                                value={inputs.brand}
                                                onChange={handleInput}
                                            >
                                                <option value="">Please choose Brand</option>

                                                {brands.map((item) => (
                                                    <option
                                                        key={item.id}
                                                        value={String(item.id)}
                                                    >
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

                                            {/* Ảnh cũ */}
                                            <ul
                                                style={{
                                                    display: "flex",
                                                    gap: "15px",
                                                    marginTop: "10px",
                                                    listStyle: "none",
                                                    padding: 0,                                                            
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                {oldImages.map((item, index) => (
                                                    <li
                                                        key={item.name}
                                                        style={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                        }}
                                                    >
                                                        <img
                                                            src={`http://localhost/laravel8/public/upload/product/${userId}/${item.name}`}
                                                            alt={item.name}
                                                            width="80"
                                                            height="100"
                                                        />

                                                        <input
                                                            type="checkbox"
                                                            value={item.name}
                                                            checked={item.checked}
                                                            onChange={handleOldImage}
                                                            style={{ marginTop: "8px" }}
                                                        />
                                                    </li>
                                                ))}
                                            </ul>

                                            {/* Ảnh mới */}
                                            <div
                                                style={{
                                                    display: "flex",
                                                    gap: "15px",
                                                    marginTop: "15px",
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                {file.map((item, index) => (
                                                    <div
                                                        key={index}
                                                        style={{
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            alignItems: "center",
                                                        }}
                                                    >
                                                        <img
                                                            src={URL.createObjectURL(item)}
                                                            alt="preview"
                                                            width="80"
                                                            height="80"
                                                        />

                                                        <input
                                                            type="checkbox" style={{marginTop: "8px" }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>

                                            <button type="submit"className="btn btn-default">Signup</button>

                            </form>

                    </div>
        </div>
    );
}

export default EditProduct;