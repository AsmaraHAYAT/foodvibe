"use client";

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-orange-600 mb-4">Reserve Your Table</h2>
      <p className="text-lg mb-6">
        Want to book a table or ask about our special menu? Contact us below!
      </p>
      <form className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded-md"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded-md"
        />
        <textarea
          placeholder="Your Message"
          className="border p-2 rounded-md"
          rows={4}
        />
        <button
          type="submit"
          className="bg-orange-600 text-white p-2 rounded-md hover:bg-orange-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
