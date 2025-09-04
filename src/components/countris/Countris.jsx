import { useEffect, useState } from "react";
import Disply from "./Disply";
import '../style.css' 

const Countris = () => {
  const [ datas , setdata] = useState([]);
  const [visitedpost, setvisitedpost] = useState([]);
 
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(data => setdata(data))
  }, []);

  const handleVisitedPost = data => {
    // console.log('add this post')
      const newvisite = [...visitedpost, data] ;
      setvisitedpost(newvisite);
  }
  
  return (
    <div>
      <h1> API : {datas.length} </h1>
      <div>
        <h3>Read post(id) : {visitedpost.length} </h3>
        <ul>
          {
            visitedpost.map(visit => <li> {visit.id} </li>)
          }
        </ul>
      </div>
     <div className="flex">
       {
        datas.map(data => <Disply data={data} handleVisitedPost={handleVisitedPost} > </Disply>)
      }
     </div>
    </div>
  );
};

export default Countris;
