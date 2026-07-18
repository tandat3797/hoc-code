import MenuLeftAcc from './MenuLeftAcc'
import MyProduct from './my-product';

function MyProductPage(props) {

    return (        
                
        <div className="container">
            <div className="row">

                <MenuLeftAcc />
                <MyProduct/>
            
            {props.children}
            </div>
        </div>
        

    );
}
export default MyProductPage;