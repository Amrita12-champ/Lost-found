function FoundItems() {
    return (
        <div className="card">
            <h2>✅ Found Items</h2>

            <p>Browse all reported found items.</p>

            <div className="item-card">
                <h4>Wallet</h4>
                <p>Found near Canteen</p>
            </div>

            <div className="item-card">
                <h4>Umbrella</h4>
                <p>Found near Block B</p>
            </div>

            <div className="item-card">
                <h4>Notebook</h4>
                <p>Found in Library</p>
            </div>
        </div>
    );
}

export default FoundItems;