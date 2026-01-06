import './App.css'
import Card from './components/Card'
import Button from './components/button'
function App(){
    return(
        <>
          <div className="container">
            <h2>Our Courses</h2>
             <div className="count"> 
                <Card title="HTML" instructor="Ali Ahmady" duration="2 months" level="Beginner">
                    <Button text="View"></Button>
                </Card>
                <Card title="CSS" instructor="Sara Ahmady" duration="3 months" level="Beginner">
                    <Button text="View"></Button>
                </Card>
                <Card title="JavaScript" instructor="Asma Soroshe" duration="4 months" level="Beginner">
                    <Button text="View"></Button>
                </Card>
             </div>
          </div>
        </>
    )
}

export default App;