import { useState } from "react";
import axios from "axios";

function ReportItem() {

    const [item, setItem] = useState({
        itemName: "",
        category: "",
        description: "",
        reporterName: "",
        contactNumber: "",
        location: "",
        type: "LOST",
        status: "OPEN"
    });
    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        setItem({
            ...item,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            let imageUrl = "";

            if (image) {

                const imageData = new FormData();

                imageData.append("file", image);

                const uploadResponse = await axios.post(
                    "http://localhost:8080/items/upload",
                    imageData
                );

                console.log(uploadResponse.data);

                imageUrl = uploadResponse.data;
            }

            const newItem = {
                ...item,
                imageUrl: imageUrl
            };

            await axios.post(
                "http://localhost:8080/items",
                newItem
            );

            alert("Item Added Successfully");

            setItem({
                itemName: "",
                category: "",
                description: "",
                location: "",
                type: "LOST",
                status: "OPEN"
            });

            setImage(null);

        } catch (error) {

            console.log(error);

            alert("Error adding item");
        }
    };
    return (
        <div className="card">
            <h2>📝 Report Item</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="itemName"
                    placeholder="Item Name"
                    value={item.itemName}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={item.category}
                    onChange={handleChange}
                    required
                />

                <br /><br />
                <input
                    type="text"
                    name="reporterName"
                    placeholder="Your Name"
                    value={item.reporterName}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="contactNumber"
                    placeholder="Contact Number"
                    value={item.contactNumber}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={item.description}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="location"
                    placeholder="Location Lost"
                    value={item.location}
                    onChange={handleChange}
                    required
                />

                <br /><br />
                <select
                    name="type"
                    value={item.type}
                    onChange={handleChange}
                    required
                >
                    <option value="LOST">Lost Item</option>
                    <option value="FOUND">Found Item</option>
                </select>

                <br /><br />
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <br /><br />

                <button type="submit">
                    Submit Item
                </button>

            </form>
        </div>
    );
}

export default ReportItem;