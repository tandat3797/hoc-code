
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function MyProduct() {
    
    const [products, setProducts] = useState([]);
    
    useEffect(() => {

        const token = localStorage.getItem("token");
        
        const config = {
            headers: {
                Authorization: "Bearer " + token,
                Accept: "application/json",
            }
        }
        axios.get("http://localhost/laravel8/public/api/user/my-product",
                 config)
        .then((res) => {
            
            console.log(res.data);
            // Đảm bảo products luôn là mảng
            if(Array.isArray(res.data.data)){
                setProducts(res.data.data);
            } else {
                setProducts(Object.values(res.data.data || {}))
            }

        })
        .catch((err) =>{
            console.log(err);
        })    

    },[])
    
    // hàm xóa sản phẩm

    const handleDelete =(id) => {
        const check = window.confirm("Bạn có muốn xóa sản phẩm này không?")
        
        if(!check) return;

        const token = localStorage.getItem("token");
        
        const config = {
            headers: {
                Authorization: "Bearer " + token,
                Accept: "application/json",                
            }
        }

        axios.get("http://localhost/laravel8/public/api/user/product/delete/" + id, config)
        .then ((res) =>{
            console.log(res.data)

            // cập nhật lại state
            setProducts((state) =>
                state.filter((item) => item.id !== id)
            )
            alert("Xóa thành công")
        })

        .catch((err) =>{
            console.log(err);
            alert("Xóa thất bại")

        })    

    }

    return (
        <div className="col-sm-9">
            <div className="table-responsive cart_info">
                <table className="table table-condensed">
                    <thead>
                    <tr className="cart_menu">
                        <td>ID</td>
                        <td>image</td>
                        <td>name</td>
                        <td>price</td>
                        <td>action</td>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td className="cart_product">
                        <a href="#"><img src="images/cart/one.png" alt=""width="80" /></a>
                        </td>
                        <td className="cart_description">
                        <h4><a href="#">Colorblock Scuba</a></h4>
                        </td>
                        <td className="cart_price">
                        <p>$59</p>
                        </td>
                        <td className="cart_total">
                        <a>edit</a>
                        <a>delete</a>
                        </td>
                    </tr>
                    <tr>
                        <td className="cart_product">
                        <a href="#"><img src="images/cart/one.png" alt=""width="80" /></a>
                        </td>
                        <td className="cart_description">
                        <h4><a href="#">Colorblock Scuba</a></h4>
                        </td>
                        <td className="cart_price">
                        <p>$59</p>
                        </td>
                        <td className="cart_total">
                        <a>edit</a>
                        <a>delete</a>
                        </td>
                    </tr>
                    <tr>
                        <td className="cart_product">
                        <a href="#"><img src="images/cart/one.png" alt=""width="80" /></a>
                        </td>
                        <td className="cart_description">
                        <h4><a href="#">Colorblock Scuba</a></h4>
                        </td>
                        <td className="cart_price">
                        <p>$59</p>
                        </td>
                        <td className="cart_total">
                        <a>edit</a>
                        <a>delete</a>
                        </td>
                    </tr>
                    {products.map((item)=> {
                        let firstImage = "";
                        
                        try{
                            const images = JSON.parse(item.image);

                            if(images.length > 0) {
                                firstImage = images[0];
                            }
                        }catch(error){
                            console.log(error);
                        }

                        return (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                
                                    <td>
                                        <img
                                            src={`http://localhost/laravel8/public/upload/product/${item.id_user}/${firstImage}`}
                                            alt=""
                                            width="80"
                                        />
                                    </td>

                                <td>{item.name}</td>

                                <td>${item.price}</td>
                            

                            <Link to ={`/account/product/edit/${item.id}`} className="btn btn-warning btn-sm me-2">edit</Link>
                            <button className="bt btn-sm" onClick={()=> handleDelete (item.id)}>delete</button>  
                            </tr>
                        )
                    })}
                

                </tbody>


                </table>
                    {/* BUTTON ADD */}
                <div>
                    <Link to="/account/add-product" className="btn btn-warning">Add New
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default MyProduct;