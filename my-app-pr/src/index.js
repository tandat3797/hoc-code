import React from 'react';
import ReactDOM from 'react-dom/client';
import{
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import './index.css';
import App from './App';
import Home from './Home'
import Index from './components/Blog/Index';
import Detail from './components/Blog/Detail';
import Login from './components/member/Login';
import Register from './components/member/Register';
import Member from './components/member/Index1';
import Update from './components/Account/MenuAcc';
import MyProductPage from './components/Account/MenuMyProduct';
import AddProduct from './components/Account/AddProduct';
import EditProduct from './components/Account/EditProduct';

import reportWebVitals from './reportWebVitals';
import Product from './components/Account/Product';
import ProductDetail from './components/Account/ProductDetails';
import ProductCart from './components/Account/ProductCart';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <App>
        <Routes>
          <Route index path='/' element={<Home/>}/>
          <Route path ='/blog/list/' element={<Index />}/>
          <Route path ='/blog/detail/:id' element={<Detail />}/>
          <Route path ='/member/login' element={<Login />}/>
          <Route path ='/member/login-register' element={<Register />}/>
          <Route path ='/member' element={<Member />}/>
          <Route path ='/account/update' element={<Update />}/>
          <Route path ='/myproduct' element={<MyProductPage />} />
          <Route path ='/account/add-product' element={<AddProduct />} />
          <Route path ='/account/product/edit/:id' element={<EditProduct />} />
          
          <Route path ='/product' element={<Product />} />

          <Route path ='/product/detail/:id' element={<ProductDetail />} />

          <Route path ='/product/cart' element={<ProductCart />} />

        </Routes>
      </App>
    </Router>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
