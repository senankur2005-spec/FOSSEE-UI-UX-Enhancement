import { useEffect, useState } from "react";

function BookingForm({ selectedWorkshop }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    workshop: selectedWorkshop || "Python for Beginners",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    setForm((prevForm) => ({
      ...prevForm,
      workshop: selectedWorkshop,
    }));
  }, [selectedWorkshop]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.college) {
      setMessage("Please fill all fields");
      return;
    }

    setMessage("Registration successful");
  };

  return (
    <section className="register-section" id="register">
      <h2 className="section-title">Register for a Workshop</h2>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Email Address
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Workshop
          <select
            name="workshop"
            value={form.workshop}
            onChange={handleChange}
          >
            <option>Python for Beginners</option>
            <option>Scilab Essentials</option>
            <option>React UI Workshop</option>
          </select>
        </label>

        <label>
          College / Institute
          <input
            type="text"
            name="college"
            placeholder="Enter your college name"
            value={form.college}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Complete Registration</button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </section>
  );
}

export default BookingForm;