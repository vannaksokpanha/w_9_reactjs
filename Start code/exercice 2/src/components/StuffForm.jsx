import { useState } from "react";
export default function StuffForm({ addItemPrice }) {
  const [iname , setiname] = useState('');
  const [money , setmoney] = useState('')

  const handleSubmit = (s) => {
    s.preventDefault();
    addItemPrice({
      name : iname,
      price : Number(money),
    })
    setiname('');
    setmoney('');
  }
  const handleitem= (i) => {
    setiname(i.target.value);
  }
  const handlemoney= (i) => {
    setmoney(i.target.value);
  }

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" value={iname} onChange={handleitem} />

      <p>Stuff price</p>
      <input type="search" placeholder="15" value={money} onChange={handlemoney}/>

      <button type="submit">Add Stuff</button>
    </form>
  );
}