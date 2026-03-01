// 1. Set Up State 
// ○ Initialize state for the user's name, email, and feedback using a single 
// formData object in the component. 
// 2. Build the Form UI 
// ○ Create input fields for the name, email, and feedback text (textarea). 
// ○ Use the name attribute for each input to match the keys in formData 
// (e.g., name, email, feedback). 
// ○ Use the onChange event to dynamically update state when users type 
// in the fields. 
// 3. Add Real-Time Feedback Preview 
// ○ Below the form, display the user’s inputs in real-time using the 
// formData state. 
// 2. Optional Features 
// ○ Add a character counter below the feedback textarea. 
// ○ Disable the "Submit" button if any field is empty. 

import '../App.css';
import { useState } from 'react';

function Form() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        feedback: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target; // Destructure from the event

        setFormData((prevData) => ({
            ...prevData,
            [name]: value, // Update only the field that matches the input's name
        }));
    };

    const isIncomplete =
        formData.name.trim() === "" ||
        formData.email.trim() === "" ||
        formData.feedback.trim() === "";

    return (
        <div className="container">
            <div className="left">
                <h1>Contact Form</h1>
                <form className="flex-container">
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" placeholder="Please enter your name." value={formData.name}
                        onChange={handleChange} /><br></br>

                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" placeholder="Please enter your email." value={formData.email}
                        onChange={handleChange} /><br></br>

                    <label for="message">Feedback:</label>
                    <textarea
                        className="feedback"
                        id="feedback"
                        name="feedback"
                        wrap="soft"
                        maxLength="200"
                        placeholder="Please enter your feedback."
                        value={formData.feedback}
                        onChange={handleChange}/>
                    <p className="characters">Characters:  {formData.feedback.length}/200</p>

                    <button type="submit" disabled={isIncomplete}>Submit</button>

                </form>
            </div>
            <h2>Live Preview</h2>
            <div className="preview">
                <p>Name: {formData.name} </p>
                <p>Email: {formData.email}</p>
                <p>Feedback:  {formData.feedback}</p>
            </div>
        </div>
    );
}

export default Form;