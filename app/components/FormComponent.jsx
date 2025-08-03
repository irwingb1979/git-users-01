'use client';
import Link from 'next/link';
import { useState } from 'react';

const FormComponent = () => {
    // State to hold the value of the input field
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e) => {
        // Prevent the default form submission behavior
        e.preventDefault();
        
        // You can now access the input value in the inputValue state
        console.log('Form submitted with value:', inputValue);
        
        // Here you would typically send the data to an API or perform an action
        
        // Optional: clear the input field after submission
        setInputValue('');
    };

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">Simple Form</h2>
            
            {/* The form element with an onSubmit handler */}
            <form onSubmit={handleSubmit} className="card w-96 bg-base-100 shadow-xl p-6">
                
                {/* Form control group for the input field */}
                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Your Name</span>
                    </label>
                    
                    {/* The text input field */}
                    <input
                        type="text"
                        placeholder="Enter your name here"
                        className="input input-bordered w-full max-w-xs"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        required
                    />
                </div>

                {/* The submit button */}
                <div className="form-control mt-6">
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default FormComponent;