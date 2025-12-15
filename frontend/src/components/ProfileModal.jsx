import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../api/client';
import './ProfileModal.css';

const ProfileModal = ({ isOpen, onClose, userId }) => {
    const { logout } = useAuth();
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        weight_kg: '',
        height_cm: '',
        diet_type: 'non-veg',
        activity_level: 'moderate',
        sleep_hours: '',
        health_conditions: '',
        fitness_goal: 'weight loss'
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && userId) {
            fetchProfile();
        }
    }, [isOpen, userId]);

    const fetchProfile = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/profile/get/${userId}`);
            if (response.ok) {
                const data = await response.json();
                // Only update if data exists (it might be empty if new user)
                if (Object.keys(data).length > 0) {
                    setFormData(prev => ({ ...prev, ...data }));
                }
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!userId) {
            alert('User ID is missing. Please reload.');
            setLoading(false);
            return;
        }

        try {
            const getNum = (val, isInt = false) => {
                if (!val && val !== 0) return null;
                const num = isInt ? parseInt(val) : parseFloat(val);
                return isNaN(num) ? null : num;
            };

            const payload = {
                ...formData,
                age: getNum(formData.age, true),
                weight_kg: getNum(formData.weight_kg),
                height_cm: getNum(formData.height_cm),
                sleep_hours: getNum(formData.sleep_hours)
            };
            // Remove user_id from body, it's in the query param
            // But if we want to be safe, just don't add it.

            const response = await fetch(`${API_BASE_URL}/profile/setup?user_id=${userId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorText = await response.text();
                // Check if the error is "User not found"
                if (response.status === 404 || errorText.includes("User not found")) {
                    alert("Session expired (Server restarted). Please Sign Up/Login again.");
                    onClose();
                    logout(); // Log the user out
                    return;
                }
                throw new Error(errorText || 'Failed to save profile');
            }

            const resData = await response.json();
            if (resData.success) {
                // Success
                onClose();
            } else {
                throw new Error(resData.message || 'Failed to save profile');
            }

        } catch (error) {
            console.error('Error saving profile:', error);
            alert(`Failed to save profile: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="profile-modal-overlay">
            <div className="profile-modal">
                <div className="profile-header">
                    <h2>Edit Profile</h2>
                    <button className="close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <form className="profile-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Age</label>
                            <input
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Weight (kg)</label>
                            <input
                                type="number"
                                name="weight_kg"
                                value={formData.weight_kg}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Height (cm)</label>
                            <input
                                type="number"
                                name="height_cm"
                                value={formData.height_cm}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Diet Type</label>
                        <select name="diet_type" value={formData.diet_type} onChange={handleChange}>
                            <option value="veg">Vegetarian</option>
                            <option value="non-veg">Non-Vegetarian</option>
                            <option value="vegan">Vegan</option>
                            <option value="egg-veg">Eggetarian</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Activity Level</label>
                        <select name="activity_level" value={formData.activity_level} onChange={handleChange}>
                            <option value="low">Sedentary (Low)</option>
                            <option value="moderate">Moderate</option>
                            <option value="high">Active (High)</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Sleep Hours (avg)</label>
                        <input
                            type="number"
                            name="sleep_hours"
                            value={formData.sleep_hours}
                            onChange={handleChange}
                            step="0.5"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Health Conditions (Optional)</label>
                        <input
                            type="text"
                            name="health_conditions"
                            value={formData.health_conditions}
                            onChange={handleChange}
                            placeholder="e.g., Migraine, Diabetes"
                        />
                    </div>

                    <div className="form-group">
                        <label>Fitness Goal</label>
                        <select name="fitness_goal" value={formData.fitness_goal} onChange={handleChange}>
                            <option value="weight loss">Weight Loss</option>
                            <option value="muscle gain">Muscle Gain</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="endurance">Endurance</option>
                        </select>
                    </div>

                    <button type="submit" className="save-btn" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Profile'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfileModal;
