import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import heroImage from "../assets/Hero.png";

function Home() {

    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8080/items")
            .then(response => {
                setItems(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    const filteredItems = items.filter(item =>
        item.itemName &&
        item.itemName.toLowerCase().includes(search.toLowerCase())
    );

    const lostItems = filteredItems.filter(
        item => item.type && item.type.toLowerCase() === "lost"
    );

    const foundItems = filteredItems.filter(
        item => item.type && item.type.toLowerCase() === "found"
    );

    return (
        <div>

            {/* Hero Section */}
            <div className="hero-section">

                <div className="hero-text">
                    <h1>Lost Something?</h1>
                    <h1>Find It Here.</h1>

                    <p>
                        A platform to report and find lost and found
                        items in our college.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/report">
                            <button>Report Item</button>
                        </Link>

                        <Link to="/items">
                            <button>View Items</button>
                        </Link>
                    </div>
                </div>

                <div className="hero-image">
                    <img src={heroImage} alt="Lost and Found" />
                </div>

            </div>

            {/* Dashboard Stats */}

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "25px",
                    margin: "40px 15px",
                    flexWrap: "wrap"
                }}
            >

                <div
                    style={{
                        background: "white",
                        width: "250px",
                        padding: "25px",
                        borderRadius: "20px",
                        textAlign: "center",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
                    }}
                >
                    <div className="stat-icon">📦</div>
                    <h3>Total Items</h3>
                    <h2>{items.length}</h2>
                </div>

                <div
                    style={{
                        background: "white",
                        width: "250px",
                        padding: "25px",
                        borderRadius: "20px",
                        textAlign: "center",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
                    }}
                >
                    <div className="stat-icon">🔍</div>
                    <h3>Lost Items</h3>
                    <h2>{lostItems.length}</h2>
                </div>

                <div
                    style={{
                        background: "white",
                        width: "250px",
                        padding: "25px",
                        borderRadius: "20px",
                        textAlign: "center",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
                    }}
                >
                    <div className="stat-icon">✅</div>
                    <h3>Found Items</h3>
                    <h2>{foundItems.length}</h2>
                </div>

            </div>



            {/* Search Bar */}
            <div className="search-section">
                <input
                    type="text"
                    placeholder="Search for items (e.g. ID Card, Wallet)"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button>Search</button>
            </div>

            {/* Recent Lost Items */}
            <div className="items-section">
                <h2>Recent Lost Items</h2>

                <div className="items-grid">
                    {lostItems.map(item => (
                        <div className="item-card" key={item.id}>

                            <img
                                src={
                                    item.imageUrl
                                        ? `http://localhost:8080/uploads/${item.imageUrl}`
                                        : "https://via.placeholder.com/150"
                                }
                                alt={item.itemName}
                                style={{
                                    width: "100%",
                                    height: "150px",
                                    objectFit: "cover",
                                    borderRadius: "10px"
                                }}
                            />

                            <h4>{item.itemName}</h4>
                            <p>{item.description}</p>
                            <p><strong>Location:</strong> {item.location}</p>

                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Found Items */}
            <div className="items-section">
                <h2>Recent Found Items</h2>

                <div className="items-grid">
                    {foundItems.map(item => (
                        <div className="item-card" key={item.id}>

                            <img
                                src={
                                    item.imageUrl
                                        ? `http://localhost:8080/uploads/${item.imageUrl}`
                                        : "https://via.placeholder.com/150"
                                }
                                alt={item.itemName}
                                style={{
                                    width: "100%",
                                    height: "150px",
                                    objectFit: "cover",
                                    borderRadius: "10px"
                                }}
                            />

                            <h4>{item.itemName}</h4>
                            <p>{item.description}</p>
                            <p><strong>Location:</strong> {item.location}</p>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Home;