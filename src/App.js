import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import ReportItem from './components/ReportItem';
import ViewItems from './components/ViewItems';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Register from './components/Register';
import LostItems from './components/LostItems';
import FoundItems from './components/FoundItems';
import ItemDetails from './components/ItemDetails';


function App() {
    return (
        <BrowserRouter>

            <div className="container">

                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/report" element={<ReportItem />} />
                    <Route path="/items" element={<ViewItems />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/lost-items" element={<LostItems />} />
                    <Route path="/found-items" element={<FoundItems />} />
                    <Route path="/item-details" element={<ItemDetails />} />
                </Routes>

            </div>

        </BrowserRouter>
    );
}

export default App;