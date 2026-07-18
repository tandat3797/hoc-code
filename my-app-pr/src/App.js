import Header from "./components/Layout/Header";
import MenuLeft from "./components/Layout/MenuLeft";
import Footer from "./components/Layout/Footer";
import MenuAcc from "./components/Account/MenuAcc";

import { useLocation } from "react-router-dom";
import MenuLeftAcc from "./components/Account/MenuLeftAcc";
import MyProductPage from "./components/Account/MenuMyProduct";

function App(props) {

    const params1 = useLocation();

  return (
    <div>
      <Header />

        <section>
          <div className="container">
            <div className="row">
              {
                params1['pathname'].includes("account")
                ? <MenuLeftAcc />
                : <MenuLeft /> 

              }
              {props.children}
            </div>
          </div>
        </section>

      <Footer />
    </div>
  );
}

export default App;