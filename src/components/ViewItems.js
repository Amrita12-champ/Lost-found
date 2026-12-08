import { useEffect, useState } from "react";
import axios from "axios";

function ViewItems() {

    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [editingItem, setEditingItem] = useState(null);

    const [editForm, setEditForm] = useState({
        itemName: "",
        category: "",
        description: "",
        reporterName: "",
        contactNumber: "",
        location: "",
        status: ""
    });

    useEffect(() => {
        axios.get("http://localhost:8080/items")
            .then(response => {
                setItems(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    const handleDelete = (id) => {

        axios.delete(`http://localhost:8080/items/${id}`)
            .then(() => {

                setItems(
                    items.filter(item => item.id !== id)
                );

                alert("Item Deleted Successfully");
            })
            .catch(error => {
                console.log(error);
                alert("Delete Failed");
            });
    };

    const handleEdit = (item) => {

        setEditingItem(item);

        setEditForm({
            itemName: item.itemName || "",
            category: item.category || "",
            description: item.description || "",
            reporterName: item.reporterName || "",
            contactNumber: item.contactNumber || "",
            location: item.location || "",
            status: item.status || ""
        });
    };
    const handleUpdate = () => {

        axios.put(
            `http://localhost:8080/items/${editingItem.id}`,
            {
                ...editingItem,
                ...editForm
            }
        )
            .then(() => {

                setItems(
                    items.map(item =>
                        item.id === editingItem.id
                            ? { ...item, ...editForm }
                            : item
                    )
                );

                alert("Item Updated Successfully");

                setEditingItem(null);
            })
            .catch(error => {
                console.log(error);
                alert("Update Failed");
            });
    };
    console.log(items);

    return (
        <div>
            <input
                type="text"
                placeholder="Search Item..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />
            {editingItem && (

                <div className="card">

                    <h2>Edit Item</h2>

                    <input
                        type="text"
                        placeholder="Item Name"
                        value={editForm.itemName}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                itemName: e.target.value
                            })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        value={editForm.category}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                category: e.target.value
                            })
                        }
                    />

                    <textarea
                        placeholder="Description"
                        value={editForm.description}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                description: e.target.value
                            })
                        }
                    />
                    <input
                        type="text"
                        placeholder="Reporter Name"
                        value={editForm.reporterName}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                reporterName: e.target.value
                            })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Contact Number"
                        value={editForm.contactNumber}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                contactNumber: e.target.value
                            })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        value={editForm.location}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                location: e.target.value
                            })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Status"
                        value={editForm.status}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                status: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <button onClick={handleUpdate}>
                        Update Item
                    </button>

                </div>

            )}
            <h2>All Lost Items</h2>

            {items
                .filter(item =>
                    item.itemName &&
                    item.itemName.toLowerCase().includes(search.toLowerCase())
                )
                .map(item => (
                <div className="card" key={item.id}>
                    <h3>{item.itemName}</h3>

                    <p><strong>Category:</strong> {item.category}</p>
                    <p><strong>Description:</strong> {item.description}</p>
                    <p><strong>Reporter:</strong> {item.reporterName}</p>
                    <p><strong>Contact:</strong> {item.contactNumber}</p>
                    <p><strong>Location:</strong> {item.location}</p>
                    <p><strong>Status:</strong> {item.status}</p>

                    <div style={{ display: "flex", gap: "10px" }}>

                        <button
                            onClick={() => handleEdit(item)}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(item.id)}
                        >
                            Delete
                        </button>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default ViewItems;