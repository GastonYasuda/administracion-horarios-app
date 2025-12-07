import { useContext } from 'react';
import logo from './logo.svg';
import { AdministrationAppContext } from '../Context/AplicationContext';


const Eg = () => {

    const { prueba } = useContext(AdministrationAppContext)




    return (
        <div className="App">
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo" />
                <p>
                    Edit <code>src/App.js</code> and save to reload.
                </p>
                <a
                    className="App-link"
                    href="https://reactjs.org"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Learn React
                </a>


                <div className='myBody'>
                    traigo todo
                </div>

                <button onClick={prueba}>TESTING</button>


            </header>
        </div>
    )
}

export default Eg
