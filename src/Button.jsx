import List from './List'

import { useState } from "react"; 
function Button(){
    const [showList, setShowList] = useState(false);

  const clickChecker = () => {
    if(showList){
        setShowList(false)
    }else setShowList(true)
  };

    return (<div><button onClick={clickChecker}>click on me</button>
    {showList && <List/>}
    </div>
        
    )
}
export default Button