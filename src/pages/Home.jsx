import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WorkshopCard from "../components/WorkshopCard";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";

function Home() {
  const [selectedWorkshop, setSelectedWorkshop] = useState("Python for Beginners");

  const workshops = [
    {
      title: "Python for Beginners",
      description: "Learn Python basics, logic building, and problem solving.",
      date: "15 April 2026",
    },
    {
      title: "Scilab Essentials",
      description: "Explore scientific computing and simulation workflows.",
      date: "18 April 2026",
    },
    {
      title: "React UI Workshop",
      description: "Understand responsive design and modern frontend practices.",
      date: "22 April 2026",
    },
  ];

  return (
    <>
      <Navbar />
      <Hero />

      <section className="workshops-section" id="workshops">
        <h2 className="section-title">Available Workshops</h2>

        <div className="workshop-grid">
          {workshops.map((workshop, index) => (
            <WorkshopCard
              key={index}
              title={workshop.title}
              description={workshop.description}
              date={workshop.date}
              onRegister={setSelectedWorkshop}
            />
          ))}
        </div>
      </section>

      <BookingForm selectedWorkshop={selectedWorkshop} />
      <Footer />
    </>
  );
}

export default Home;