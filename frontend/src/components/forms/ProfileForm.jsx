import { useState } from 'react';

export default function ProfileForm({
  initialValues = {},
  onSubmit,
  loading = false,
  disabled = false,
}) {
  const [values, setValues] = useState({
    full_name: initialValues.full_name || '',
    email: initialValues.email || '',
    phone: initialValues.phone || '',
    location: initialValues.location || '',
    linkedin: initialValues.linkedin || '',
    github: initialValues.github || '',
    portfolio: initialValues.portfolio || '',
    summary: initialValues.summary || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#a1a1aa]">Full Name</label>
          <input
            name="full_name"
            value={values.full_name}
            onChange={handleChange}
            disabled={disabled}
            className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#a1a1aa]">Email</label>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            disabled={disabled}
            className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
            placeholder="john@example.com"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#a1a1aa]">Phone</label>
          <input
            name="phone"
            value={values.phone}
            onChange={handleChange}
            disabled={disabled}
            className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
            placeholder="+1 234 567 8900"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#a1a1aa]">Location</label>
          <input
            name="location"
            value={values.location}
            onChange={handleChange}
            disabled={disabled}
            className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
            placeholder="City, Country"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-[#a1a1aa]">LinkedIn</label>
        <input
          name="linkedin"
          value={values.linkedin}
          onChange={handleChange}
          disabled={disabled}
          className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
          placeholder="linkedin.com/in/username"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-[#a1a1aa]">GitHub</label>
        <input
          name="github"
          value={values.github}
          onChange={handleChange}
          disabled={disabled}
          className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
          placeholder="github.com/username"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-[#a1a1aa]">Portfolio</label>
        <input
          name="portfolio"
          value={values.portfolio}
          onChange={handleChange}
          disabled={disabled}
          className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
          placeholder="https://portfolio.example.com"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-[#a1a1aa]">Professional Summary</label>
        <textarea
          name="summary"
          rows={4}
          value={values.summary}
          onChange={handleChange}
          disabled={disabled}
          className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none transition-colors"
          placeholder="Brief professional summary..."
        />
      </div>

      <button
        type="submit"
        disabled={loading || disabled}
        className="w-full bg-[#6366f1] text-white px-4 py-2 rounded-md font-medium hover:bg-[#4f46e5] disabled:opacity-50 transition-colors"
      >
        Save Profile
      </button>
    </form>
  );
}
