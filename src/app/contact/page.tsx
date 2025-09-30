const Contact = () => {
  return (
    <div className="py-16 fade-in">
      <h1 className="text-3xl font-bold text-primary mb-4">Contact</h1>
      <p className="text-lg mb-6">
        Get in touch via the form below.
      </p>
      <form className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-lg p-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-lg p-2"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-gray-300 rounded-lg p-2"
          rows={4}
        />
        <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
