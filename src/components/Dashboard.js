import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [items, setItems] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/items")
            .then(response => setItems(response.data))
            .catch(error => console.log(error));
    }, []);

    const totalItems = items.length;
    const openItems = items.filter(item => item.status === "OPEN").length;
    const resolvedItems = items.filter(item => item.status === "RESOLVED").length;

    return (
        <div>

            <div className="card">
                <h2>📊 Dashboard Overview</h2>
            </div>

            <div className="dashboard">

                <div className="card">
                    <h3>📦 Total Items</h3>
                    <h2>{totalItems}</h2>
                </div>

                <div className="card">
                    <h3>🔓 Open Items</h3>
                    <h2>{openItems}</h2>
                </div>

                <div className="card">
                    <h3>✅ Resolved Items</h3>
                    <h2>{resolvedItems}</h2>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;