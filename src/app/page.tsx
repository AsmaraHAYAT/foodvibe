"use client";

export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-orange-600 mb-4">
        Welcome to FoodVibe
      </h2>
      <p className="text-lg mb-6">
        Discover delicious recipes, mouthwatering dishes, and the joy of cooking.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <img
          src="pasta.jpg"
          alt="Pasta Dish"
          className="rounded-2xl shadow-md mx-auto"
        />
        <img
          src="burger.jpg"
          alt="Burger"
          className="rounded-2xl shadow-md mx-auto"
        />
        <img
          src="salad.jpg"
          alt="Salad"
          className="rounded-2xl shadow-md mx-auto"
        />
      </div>
    </div>
  );
}
