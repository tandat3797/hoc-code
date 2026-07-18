import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


function Index () {
    const [getItem, setItem] = useState([]);

    useEffect(()=> {
        axios.get('http://localhost/laravel8/public/api/blog')
        .then(response => {
            console.log(response.data);

            setItem(response.data.blog)
        })
        .catch(function(error){
            console.log(error)
        })

    },[])

    function fetchData() {
        if(getItem.data){
            return getItem.data.map((value,key)=>(
              <div className="single-blog-post" key={key}>
                  <h3>{value.title}</h3>
                  <div className="post-meta">
                    <ul>
                      <li><i className="fa fa-user" /> Admin</li>
                      <li><i className="fa fa-calendar" /> {value.created_at}</li>
                    </ul>
                  </div>
                  <a href ="#">
                    <img src={"http://localhost/laravel8/public/upload/Blog/image/" + value.image}alt="" />
                  </a>
                  <p>{value.description}</p>
                <Link to={"/blog/detail/" + value.id} className="btn btn-primary">Read More</Link>
              </div>
            ))
        }
    }
    return (
      <div className="col-sm-9">
        <div className="blog-post-area">
          <h2 className="title text-center">Latest From our Blog</h2>
          {fetchData()}
          <div className="pagination-area">
            <ul className="pagination">
              <li><a href ="#" className="active">1</a></li>
              <li><a href ="#">2</a></li>
              <li><a href ="#">3</a></li>
              <li><a href ="#"><i className="fa fa-angle-double-right" /></a></li>
            </ul>
          </div>
        </div>
      </div>        
    )
}
export default Index;
