import { useEffect, useState } from "react";
import axios from "axios";

function LostItems() {

    const [items, setItems] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/items")
            .then(response => {
                const lostItems = response.data.filter(
                    item => item.type === "LOST"
                );
                setItems(lostItems);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    return (
        <div className="card">

            <h2>📦 Lost Items</h2>

            <p>Browse all reported lost items.</p>

            <div className="items-grid">

                {items.map(item => (
                    <div className="item-card" key={item.id}>

                        <h4>{item.itemName}</h4>

                        <p>{item.description}</p>

                        <p>
                            <strong>Location:</strong> {item.location}
                        </p>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default LostItems;