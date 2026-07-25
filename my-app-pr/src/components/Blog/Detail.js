import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Detail (props) {
    let params = useParams();
    
    const [getData, setData] = useState ({});
    const [comment, setComment] = useState ([]);
	const [message, setMessage] = useState("");

    useEffect (() => {
        axios.get('http://localhost/laravel8/public/api/blog/detail/' + params.id)
        .then (response => {
            const blogData = response.data.data
            setData(blogData)

            if(blogData.comment){
                setComment(blogData.comment)
            }
        })
        .catch(function(error){
            console.log(error)
        })
    },[params.id])

	function renderDetail() { 	
        if(getData){
            return(
              <div className="single-blog-post">
                  <h3>{getData.title}</h3>
                  <div className="post-meta">
                    <ul>
                      <li><i className="fa fa-user" /> Admin</li>
                      <li><i className="fa fa-calendar" /> {getData.created_at}</li>
                    </ul>
                  </div>
                  <a href ="#">
                    <img src={"http://localhost/laravel8/public/upload/Blog/image/" + getData.image}alt="" />
                  </a>
                  <p>{getData.description}</p>
				<div className="pager-area">
					<ul className="pager pull-right">
						<li><a href="#">Pre</a></li>
						<li><a href="#">Next</a></li>
					</ul>
				</div>				  
              </div>
            )
        }		
	}

    const handleComment = (e) => {
        e.preventDefault();

        const isLoggined = localStorage.getItem('token');

        if(!isLoggined){
            alert("Vui lòng đăng nhập trước khi bình luận")
            return;
        }
        if(!message){
            alert("Vui lòng nhập comment");
            return;
        }
        const userData = JSON.parse(localStorage.getItem("auth"));

        const newComment = {
            comment: message,
            image: userData.avatar,
        }
        setComment([...comment,newComment])

        console.log("Nội dung comment: ",message)

        setMessage("");

    }
	return (
		<div className="col-sm-9">
			<div className="blog-post-area">
				<h2 className="title text-center">Latest From our Blog</h2>
				{renderDetail()}
				<div className ="pagination-area">	
					<ul className="pagination">
					<li><a href ="#" className="active">1</a></li>
					<li><a href ="#">2</a></li>
					<li><a href ="#">3</a></li>
					<li><a href ="#"><i className="fa fa-angle-double-right" /></a></li>
					</ul>
				</div>
            </div>
            <div className="rating-area">
                <ul className="ratings">
                <li className="rate-this">Rate this item:</li>
                <li>
                    <i className="fa fa-star color" />
                    <i className="fa fa-star color" />
                    <i className="fa fa-star color" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                </li>
                <li className="color">(6 votes)</li>
                </ul>
                <ul className="tag">
                <li>TAG:</li>
                <li><a className="color" href="#">Pink <span>/</span></a></li>
                <li><a className="color" href="#">T-Shirt <span>/</span></a></li>
                <li><a className="color" href="#">Girls</a></li>
                </ul>
            </div>
            <div className="response-area">
                <h2>{comment.length} RESPONSES</h2>
                <ul className="media-list">
                    {comment.map((item,index)=>{
                        console.log("comment item: ", item)
                        return(
                            <div>
                                <li className="media" key={index}>
                                    <a className="pull-left" href="#">
                                    <img src={"http://localhost/laravel8/public/upload/user/avatar/" + item['image']} alt="" width="180"/>
                                    </a>
                                    <div className="media-body">
                                        <ul className="sinlge-post-meta">
                                        <li><i className="fa fa-user" />Janis Gallagher</li>
                                        <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                                        <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                                        </ul>
                                        <p>{item.comment}</p>
                                        <a className="btn btn-primary" href="#"><i className="fa fa-reply" />Replay</a>
                                    </div>
                                </li>

                            </div>
                        )
                })}

                </ul>					
            </div>
            <div className="replay-box">
                <div className="row">
                <div className="col-sm-12">
                    <h2>Leave a replay</h2>
                    <div className="text-area">
                    <div className="blank-arrow">
                        <label>Your Name</label>
                    </div>
                    <span>*</span>
                    <textarea name="message" rows={11} value={message} onChange={(e) => setMessage(e.target.value)} />
                    <button type="button" onClick={handleComment}className="btn btn-primary" href="#">Post comment</button>
                    </div>
                </div>
                </div>
            </div>
        </div> 
    )
}
export default Detail;