
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";


function ProductCart() {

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
    const increaseQty = (id) => {
        const data = products.map((item) => {
            if (item.id === id) {
                return {
                    ...item,
                    qty: (item.qty || 1) + 1
                };
            }
            return item;
        });

        setProducts(data);
    };
    const decreaseQty = (id) => {
        const data = products.map((item) => {
            if (item.id === id) {
                return {
                    ...item,
                    qty: item.qty > 1 ? item.qty - 1 : 1
                };
            }
            return item;
        });

        setProducts(data);
    };
    const total = products.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.qty || 1),0
    );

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
      <div>
        <section id="cart_items">
          <div className="container">
            <div className="breadcrumbs">
              <ol className="breadcrumb">
                <li><a href="/">Home</a></li>
                <li className="active">Shopping Cart</li>
              </ol>
            </div>
            <div className="table-responsive cart_info">
              <table className="table table-condensed">
                <thead>
                  <tr className="cart_menu">
                    <td className="image">Item</td>
                    <td className="description" />
                    <td className="price">Price</td>
                    <td className="quantity">Quantity</td>
                    <td className="total">Total</td>
                    <td />
                  </tr>
                </thead>
                <tbody>
      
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
                              <td className="cart_product">
                                      <a>
                                          <img
                                              src={"http://localhost/laravel8/public/upload/product/" + item.id_user + "/" + firstImage}
                                              alt=""
                                              width="100"
                                          />
                                      </a>
                              </td>
                              <td className="cart_description">
                                  <h4><a>{item.name}</a></h4>
                                  <p>Web ID: {item.id}</p>
                              </td>
                              <td className="cart_price">
                                  <p>${item.price}</p>
                              </td>
                              <td className="cart_quantity">
                                <div className="cart_quantity_button">
                                  <a className="cart_quantity_up" href="#" onClick={(e) => {e.preventDefault(); increaseQty(item.id)}}> + </a>
                                  <input className="cart_quantity_input" type="text" name="quantity" value={item.qty ||1} autoComplete="off" size={2} />
                                  <a className="cart_quantity_down" href="#"onClick={(e) => {e.preventDefault(); decreaseQty(item.id)}}> - </a>
                                </div>
                              </td>
                              <td className="cart_total">
                                <p className="cart_total_price">${Number(item.price)* Number(item.qty||1)}</p>
                              </td>
                              <td className="cart_delete">
                                  <a className="cart_quantity_delete" href="#" onClick={(e) => {e.preventDefault(); handleDelete(item.id)}}><i className="fa fa-times"></i>
                                  </a>
                              </td>
                            </tr>
                        )
                  })}

                </tbody>
              </table>
            </div>
          </div>
          
        </section>
        <section id="do_action">
          <div className="container">
            <div className="heading">
              <h3>What would you like to do next?</h3>
              <p>Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.</p>
            </div>
            <div className="row">
              <div className="col-sm-6">
                <div className="chose_area">
                  <ul className="user_option">
                    <li>
                      <input type="checkbox" />
                      <label>Use Coupon Code</label>
                    </li>
                    <li>
                      <input type="checkbox" />
                      <label>Use Gift Voucher</label>
                    </li>
                    <li>
                      <input type="checkbox" />
                      <label>Estimate Shipping &amp; Taxes</label>
                    </li>
                  </ul>
                  <ul className="user_info">
                    <li className="single_field">
                      <label>Country:</label>
                      <select>
                        <option>United States</option>
                        <option>Bangladesh</option>
                        <option>UK</option>
                        <option>India</option>
                        <option>Pakistan</option>
                        <option>Ucrane</option>
                        <option>Canada</option>
                        <option>Dubai</option>
                      </select>
                    </li>
                    <li className="single_field">
                      <label>Region / State:</label>
                      <select>
                        <option>Select</option>
                        <option>Dhaka</option>
                        <option>London</option>
                        <option>Dillih</option>
                        <option>Lahore</option>
                        <option>Alaska</option>
                        <option>Canada</option>
                        <option>Dubai</option>
                      </select>
                    </li>
                    <li className="single_field zip-field">
                      <label>Zip Code:</label>
                      <input type="text" />
                    </li>
                  </ul>
                  <a className="btn btn-default update" href>Get Quotes</a>
                  <a className="btn btn-default check_out" href>Continue</a>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="total_area">
                  <ul>
                    <li>Cart Sub Total <span>${total}</span></li>
                    <li>Eco Tax <span>$2</span></li>
                    <li>Shipping Cost <span>Free</span></li>
                    <li>Total <span>${total+2}</span></li>
                  </ul>
                  <a className="btn btn-default update" href>Update</a>
                  <a className="btn btn-default check_out" href>Check Out</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        </div>      
    );
}
export default ProductCart;




// lan dau lay ve: 
// git clone link 

// add 1 file mơi vao 
// git add -A 

// ghi chu:
// git commit -a -m "...."


// dua file len git :
// git push origin main