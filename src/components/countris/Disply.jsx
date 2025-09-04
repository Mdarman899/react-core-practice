import { useState } from 'react';
import '../style.css'

const Disply = ({ data , handleVisitedPost }) => {
  const { id, userId, title, body } = data;

  const [visited ,setvisited] = useState(false);
  const handlclick = () =>{
    setvisited(!visited);
  }

  // const [marked , setmarked] = useState(false);
  // const handleVisitedMark = () =>{
  //   setmarked(!marked)
  // }

  // console.log(handleVisitedPost);

  return (
    <div className="disply">
      <h4>Id : {id} </h4>
      <h5>UserId : {userId} </h5>
      <h5>Title : {title}</h5>
      <p>{body}</p>
      <button onClick={()=>handleVisitedPost(data)}>Mark as read</button> <br />
      <button onClick={handlclick}>{visited ? 'Read':'Reading'}</button>
      {visited ? 'I read this.':'i dont read this.'}
    </div>
  );
};

export default Disply;
