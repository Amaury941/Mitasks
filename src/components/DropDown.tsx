import {useState} from "react";

interface Props {
    children: Array<string>,
}
function DropDown ({children}:Props) {
const [showing,setShowing] = useState(false);

return (
<>
<div >
  <button className="btn btn-secondary dropdown-toggle" onClick={()=>(setShowing(!showing))} type="button" id="dropdownMenu2" data-toggle="dropdown" aria-haspopup="true" aria-expanded={showing}></button>
  
  <div className={"dropdown-menu dropdown-menu-right dropdown-menu-lg-right "+(showing && "show")} aria-labelledby="dropdownMenu2">
    {children.map((item)=>(<button className="dropdown-item" type="button">{item}</button>))}
  </div>
</div>
</>)
}

export default DropDown;
