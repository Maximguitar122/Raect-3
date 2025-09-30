import React from "react";
import './Card.css'
export default function Card( {
 headerColor,
  footerColor,
  headerText,
  price,
  description,
  footerText,

}) {
  return (
    <div className={"Card"}>
      <div className={"CardHeader"} style={{backgroundColor: headerColor}}>
        <h1>{headerText}</h1>
      </div>
      <div className={"CardPrice"}>
        <p>{price}</p>
      </div>
      <ul className={"CardDescription"}>
        {description.map((item, index) => (
      <li key={index} className={item.available ?
        "available":
        "not-available" }>
        {item.text}
      </li>
        ))}
      </ul>
      <div className={"CardFooter"} style={{backgroundColor: footerColor}}>
        <button>{footerText}</button>

      </div>
    </div>
  )

}
