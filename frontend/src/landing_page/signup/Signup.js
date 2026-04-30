import React, { useState } from "react";

function Signup() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        // Here you can add logic to send data to backend
        console.log('Form submitted:', formData);
        alert('Signup successful! (This is a demo)');
    };

    return (
        <div className="container" style={{ paddingTop: "120px", paddingBottom: "80px" }}>
            <div className="row">
                <div className="col-12 text-center mb-5">
                    <h1 style={{ fontSize: "2.5rem", fontWeight: "300", marginBottom: "20px" }}>
                        Open a Zerodha account
                    </h1>
                    <p style={{ fontSize: "1.2rem", color: "#666", marginBottom: "40px" }}>
                        Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
                    </p>
                </div>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <div className="text-center">
                                <img
                                    src="media/images/signup.png"
                                    alt="Signup"
                                    style={{ width: "100%", maxWidth: "400px" }}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body p-4">
                                    <h3 className="card-title mb-4" style={{ fontWeight: "300" }}>
                                        Signup now
                                    </h3>
                                    <form onSubmit={handleSubmit}>
                                        <div className="row mb-3">
                                            <div className="col-6">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="First name"
                                                    name="firstName"
                                                    value={formData.firstName}
                                                    onChange={handleChange}
                                                    required
                                                    style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px" }}
                                                />
                                            </div>
                                            <div className="col-6">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Last name"
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleChange}
                                                    required
                                                    style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px" }}
                                                />
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px" }}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <input
                                                type="tel"
                                                className="form-control"
                                                placeholder="Mobile number"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px" }}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px" }}
                                            />
                                        </div>
                                        <div className="mb-4">
                                            <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Confirm password"
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                required
                                                style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px" }}
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="btn btn-primary w-100"
                                            style={{
                                                backgroundColor: "#387ed1",
                                                border: "none",
                                                padding: "12px",
                                                fontSize: "1.1rem",
                                                borderRadius: "4px"
                                            }}
                                        >
                                            Continue
                                        </button>
                                    </form>
                                    <p className="text-center mt-3 mb-0" style={{ fontSize: "0.9rem", color: "#666" }}>
                                        I authorise Zerodha to contact me even if my number is registered on DND. I authorise Zerodha to fetch my KYC information from the C-KYC registry with my PAN.
                                        <br />
                                        Please visit <a href="#" style={{ color: "#387ed1" }}>this article</a> to know more.
                                    </p>
                                    <p className="text-center mt-2" style={{ fontSize: "0.9rem", color: "#666" }}>
                                        If you are looking to open a HUF, Corporate, Partnership, or NRI account, you have to use the <a href="#" style={{ color: "#387ed1" }}>offline forms</a>.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mt-5">
                <div className="col-12">
                    <div className="row text-center">
                        <div className="col-md-4 mb-4">
                            <div style={{ fontSize: "2rem", color: "#387ed1", marginBottom: "10px" }}>
                                <i className="fa fa-shield"></i>
                            </div>
                            <h5>Free equity delivery</h5>
                            <p style={{ color: "#666", fontSize: "0.9rem" }}>
                                All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.
                            </p>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div style={{ fontSize: "2rem", color: "#387ed1", marginBottom: "10px" }}>
                                <i className="fa fa-inr"></i>
                            </div>
                            <h5>Intraday and F&O trades</h5>
                            <p style={{ color: "#666", fontSize: "0.9rem" }}>
                                Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.
                            </p>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div style={{ fontSize: "2rem", color: "#387ed1", marginBottom: "10px" }}>
                                <i className="fa fa-mobile"></i>
                            </div>
                            <h5>Free direct MF</h5>
                            <p style={{ color: "#666", fontSize: "0.9rem" }}>
                                All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;
