import React from "react";

const steps = [
  { title: "Search", desc: "Enter your travel details and find the best flights." },
  { title: "Compare", desc: "Choose from top airlines and best prices." },
  { title: "Book", desc: "Secure your ticket in just a few clicks." },
  { title: "Fly", desc: "Enjoy your journey hassle-free!" },
];

const HowItWorks = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold mb-8">How It Works</h2>
      <div className="grid gap-8 md:grid-cols-4 px-4">
        {steps.map((step, idx) => (
          <div key={idx} className="p-6 border rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
