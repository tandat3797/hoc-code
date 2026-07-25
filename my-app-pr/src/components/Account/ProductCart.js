
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";


function ProductCart() {

    const [products,setProducts] = useState([]);



    // Lấy sản phẩm trong cart
    useEffect(()=>{


        const cart =
        JSON.parse(localStorage.getItem("cart")) || {};



        console.log("LOCAL CART:",cart);



        if(Object.keys(cart).length === 0){

            setProducts([]);

            return;

        }



        const token =
        localStorage.getItem("token");



        axios.post(

            "http://localhost/laravel8/public/api/product/cart",

            cart,

            {

                headers:{
                    Authorization:"Bearer " + token,
                    Accept:"application/json"
                }

            }

        )

        .then(res=>{


            console.log("CART API:",res.data);



            const data =
            res.data.data.map(item=>({

                ...item,

                qty:Number(cart[item.id]) || 1

            }));


            setProducts(data);



        })


        .catch(err=>{

            console.log(err);

        });



    },[]);






    // tăng số lượng
    const increaseQty=(id)=>{


        let cart =
        JSON.parse(localStorage.getItem("cart")) || {};



        cart[id] =
        Number(cart[id] || 0) + 1;



        localStorage.setItem(

            "cart",

            JSON.stringify(cart)

        );



        setProducts(prev=>

            prev.map(item=>

                item.id===id

                ?

                {
                    ...item,
                    qty:item.qty+1
                }

                :

                item

            )

        );


    };






    // giảm số lượng
    const decreaseQty=(id)=>{


        let cart =
        JSON.parse(localStorage.getItem("cart")) || {};



        if(cart[id] > 1){


            cart[id]--;



            localStorage.setItem(

                "cart",

                JSON.stringify(cart)

            );



            setProducts(prev=>

                prev.map(item=>

                    item.id===id

                    ?

                    {
                        ...item,
                        qty:item.qty-1
                    }

                    :

                    item

                )

            );


        }



    };







    // xóa sản phẩm
    const handleDelete=(id)=>{


        let cart =
        JSON.parse(localStorage.getItem("cart")) || {};



        delete cart[id];



        localStorage.setItem(

            "cart",

            JSON.stringify(cart)

        );



        setProducts(prev=>

            prev.filter(item=>item.id!==id)

        );


    };







    // tổng tiền
    const total = products.reduce(

        (sum,item)=>

        sum + Number(item.price)*Number(item.qty),

        0

    );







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


