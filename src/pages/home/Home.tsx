// import Year from "../../component/charts/Year/Year"
import Likehood from "../../component/charts/Likehood/Likehood"

import Intencity from "../../component/charts/intencity/Intencity"
import Relevence from "../../component/charts/relevence/Relevence"
import Endyear from "../../component/charts/Year/Endyear"
//import {data} from "../../Data"
import "./home.scss"

const Home = () => {
  return (
    <div className="home">
        
        <div className="box box1"><Intencity/></div>
        <div className="box box2"><Likehood/></div>
        <div className="box box3"><Relevence/></div>
        {/* <div className="box box4"><MapChart /></div> */}
        <div className="box box5"><Endyear/></div>
        <div className="box box6">Box6</div>
        <div className="box box7">Box7</div>
        <div className="box box8">Box8</div>
        
    </div>
  )
}

export default Home
