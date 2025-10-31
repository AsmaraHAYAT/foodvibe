"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-orange-600 mb-4">About FoodVibe</h2>
      <p className="text-lg mb-6">
        FoodVibe was founded by passionate chefs who believe that cooking is an art.
        We create dishes that bring families together and fill hearts with joy.
      </p>
      <img
        src="chef.jpg"
        alt="Chef cooking"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
    </div>
  );
}
