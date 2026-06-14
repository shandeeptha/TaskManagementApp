 import Login from "./Login";
import Dashboard from "./Dashboard";

function App(){

const login = localStorage.getItem("login");


return login==="true"?<Dashboard/> : <Login/>;

}
export default App;