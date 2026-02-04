import { useState, useEffect } from 'react';
import { catalogApi } from '../api/axiosConfig';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('destination');
    const [destinationsList, setDestinationsList] = useState([]);

    // --- Destination Form State (UPDATED) ---
    const [destination, setDestination] = useState({
        name: '',
        country: '',
        location: '',
        description: '',
        imageUrl: ''   // ✅ NEW
    });

    // --- Tour Package Form State ---
    const [tourPackage, setTourPackage] = useState({
        packageName: '',
        price: '',
        duration: '',
        availableSlots: '',
        startDate: '',
        endDate: '',
        imageUrl: '',
        destinationId: ''
    });

    // Load destinations
    useEffect(() => {
        fetchDestinations();
    }, []);

    const fetchDestinations = async () => {
        try {
            const response = await catalogApi.get('/destinations');
            setDestinationsList(response.data);
        } catch (error) {
            console.error('Error loading destinations', error);
        }
    };

    // --- Destination Handlers ---
    const handleDestChange = (e) => {
        setDestination({ ...destination, [e.target.name]: e.target.value });
    };

    const handleDestSubmit = async (e) => {
        e.preventDefault();
        const toastId = toast.loading('Adding destination...');
        try {
            await catalogApi.post('/destinations', destination);
            toast.success('Destination Added!', { id: toastId });
            setDestination({
                name: '',
                country: '',
                location: '',
                description: '',
                imageUrl: ''
            });
            fetchDestinations();
        } catch (error) {
            toast.error('Failed to add destination.', { id: toastId });
        }
    };

    // --- Package Handlers ---
    const handlePackageChange = (e) => {
        setTourPackage({ ...tourPackage, [e.target.name]: e.target.value });
    };

    const handlePackageSubmit = async (e) => {
        e.preventDefault();
        const toastId = toast.loading('Adding package...');

        const payload = {
            packageName: tourPackage.packageName,
            price: parseFloat(tourPackage.price),
            duration: tourPackage.duration,
            availableSlots: parseInt(tourPackage.availableSlots),
            startDate: tourPackage.startDate,
            endDate: tourPackage.endDate,
            imageUrl: tourPackage.imageUrl,
            destination: {
                id: parseInt(tourPackage.destinationId)
            }
        };

        try {
            await catalogApi.post('/packages', payload);
            toast.success('Package Added!', { id: toastId });
            setTourPackage({
                packageName: '',
                price: '',
                duration: '',
                availableSlots: '',
                startDate: '',
                endDate: '',
                imageUrl: '',
                destinationId: ''
            });
        } catch (error) {
            toast.error('Failed to add package.', { id: toastId });
        }
    };

    return (
        <div className="container">
            <Toaster position="top-right" />

            {/* Header */}
            <div className="admin-header">
                <h1>Admin Panel</h1>
                <button className="btn-back" onClick={() => navigate('/dashboard')}>
                    Back to Dashboard
                </button>
            </div>

            {/* Tabs */}
            <div className="admin-tabs">
                <button
                    className={`tab-btn ${activeTab === 'destination' ? 'active' : ''}`}
                    onClick={() => setActiveTab('destination')}
                >
                    Add Destination
                </button>
                <button
                    className={`tab-btn ${activeTab === 'package' ? 'active' : ''}`}
                    onClick={() => setActiveTab('package')}
                >
                    Add Tour Package
                </button>
            </div>

            <div className="card admin-card">
                {/* --- Add Destination --- */}
                {activeTab === 'destination' && (
                    <form onSubmit={handleDestSubmit}>
                        <h2>Add New Destination</h2>

                        <label>Destination Name</label>
                        <input
                            name="name"
                            value={destination.name}
                            onChange={handleDestChange}
                            required
                        />

                        <label>Country</label>
                        <input
                            name="country"
                            value={destination.country}
                            onChange={handleDestChange}
                            required
                        />

                        <label>Location / Region</label>
                        <input
                            name="location"
                            value={destination.location}
                            onChange={handleDestChange}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={destination.description}
                            onChange={handleDestChange}
                            rows="3"
                            required
                        />

                        {/* ✅ NEW: Destination Image */}
                        <label>Destination Image URL</label>
                        <input
                            name="imageUrl"
                            value={destination.imageUrl}
                            onChange={handleDestChange}
                            placeholder="http://localhost:8082/images/goa.jpg"
                            required
                        />

                        <button type="submit" className="btn-submit">
                            Add Destination
                        </button>
                    </form>
                )}

                {/* --- Add Tour Package --- */}
                {activeTab === 'package' && (
                    <form onSubmit={handlePackageSubmit}>
                        <h2>Add New Tour Package</h2>

                        <label>Select Destination</label>
                        <select
                            name="destinationId"
                            value={tourPackage.destinationId}
                            onChange={handlePackageChange}
                            required
                        >
                            <option value="">-- Choose Destination --</option>
                            {destinationsList.map(dest => (
                                <option key={dest.id} value={dest.id}>
                                    {dest.name} ({dest.country})
                                </option>
                            ))}
                        </select>

                        <label>Package Name</label>
                        <input
                            name="packageName"
                            value={tourPackage.packageName}
                            onChange={handlePackageChange}
                            required
                        />

                        <label>Price (₹)</label>
                        <input
                            type="number"
                            name="price"
                            value={tourPackage.price}
                            onChange={handlePackageChange}
                            required
                        />

                        <label>Duration</label>
                        <input
                            name="duration"
                            value={tourPackage.duration}
                            onChange={handlePackageChange}
                            required
                        />

                        <label>Available Slots</label>
                        <input
                            type="number"
                            name="availableSlots"
                            value={tourPackage.availableSlots}
                            onChange={handlePackageChange}
                            required
                        />

                        <label>Start Date</label>
                        <input
                            type="date"
                            name="startDate"
                            value={tourPackage.startDate}
                            onChange={handlePackageChange}
                            required
                        />

                        <label>End Date</label>
                        <input
                            type="date"
                            name="endDate"
                            value={tourPackage.endDate}
                            onChange={handlePackageChange}
                            required
                        />

                        <label>Package Image URL</label>
                        <input
                            name="imageUrl"
                            value={tourPackage.imageUrl}
                            onChange={handlePackageChange}
                            required
                        />

                        <button type="submit" className="btn-submit">
                            Add Package
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;
