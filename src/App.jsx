import { Link } from 'react-router-dom';
import Header from './components/header/header'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {  
 
  return (
    <>
    <Header/>
    <div>
      <button>
        <Link to= "/users"> User Page</Link>
      </button>
      <button>
        <Link to= "/admins">Admin Page</Link>
      </button>
    </div>

    </>
  );
}

export default App
