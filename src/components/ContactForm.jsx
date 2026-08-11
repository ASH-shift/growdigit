import { useState } from 'react';

const serviceOptions = [
  'SEO Optimization',
  'Social Media Marketing',
  'Google Ads',
  'Content Marketing',
  'Email Marketing',
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

function validate(fields) {
  const errors = {};

  if (!fields.name.trim()) {
    errors.name = 'Full name is required.';
  } else if (/\d/.test(fields.name)) {
    errors.name = 'Name must not contain numbers.';
  }

  if (!fields.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!fields.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d+$/.test(fields.phone)) {
    errors.phone = 'Phone number must contain only digits.';
  } else if (fields.phone.length > 10) {
    errors.phone = 'Phone number must not exceed 10 digits.';
  }

  if (!fields.service) {
    errors.service = 'Please select a service.';
  }

  return errors;
}

function InputField({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const fieldClass = (error) =>
  `w-full px-4 py-3 rounded-xl border text-gray-800 text-sm placeholder-gray-400 outline-none transition-all duration-200 focus:ring-2 ${
    error
      ? 'border-rose-300 bg-rose-50 focus:ring-rose-200'
      : 'border-orange-100 bg-white focus:border-orange-400 focus:ring-orange-100'
  }`;

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 1800));
    console.log('Form submitted:', form);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#fffaf5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Let's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
              Work Together
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Ready to grow? Fill out the form below and our team will reach out within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {[
              {
                icon: '📞',
                title: 'Call Us',
                value: '+91 98765 43210',
                sub: 'Mon–Fri, 9 AM – 6 PM',
              },
              {
                icon: '📧',
                title: 'Email Us',
                value: 'hello@growdigit.in',
                sub: 'We reply within 24 hours',
              },
              {
                icon: '📍',
                title: 'Visit Us',
                value: 'Mumbai, Maharashtra',
                sub: 'By appointment only',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-orange-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all duration-200"
              >
                <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide mb-0.5">{item.title}</p>
                  <p className="font-bold text-gray-800">{item.value}</p>
                  <p className="text-gray-400 text-sm">{item.sub}</p>
                </div>
              </div>
            ))}

            <div className="p-5 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl text-white shadow-xl shadow-orange-200">
              <p className="font-bold text-lg mb-1">Free Consultation</p>
              <p className="text-white/80 text-sm">
                No commitment. No credit card. Just a conversation about how we can help you grow.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-orange-100 shadow-xl shadow-orange-50 p-7 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-200 mb-6 animate-fade-in-up">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-3 animate-fade-in-up delay-100">
                  Message Sent!
                </h3>
                <p className="text-gray-500 text-lg mb-8 animate-fade-in-up delay-200">
                  Thank you! We will contact you shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-orange-50 text-orange-600 font-semibold rounded-xl border border-orange-200 hover:bg-orange-100 transition-colors duration-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <InputField label="Full Name *" id="name" error={errors.name}>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      className={fieldClass(errors.name)}
                    />
                  </InputField>

                  <InputField label="Email Address *" id="email" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={fieldClass(errors.email)}
                    />
                  </InputField>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <InputField label="Phone Number *" id="phone" error={errors.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="9876543210"
                      value={form.phone}
                      onChange={handleChange}
                      maxLength={10}
                      className={fieldClass(errors.phone)}
                    />
                  </InputField>

                  <InputField label="Service *" id="service" error={errors.service}>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${fieldClass(errors.service)} cursor-pointer`}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </InputField>
                </div>

                <InputField label="Message" id="message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your project and goals..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${fieldClass(errors.message)} resize-none`}
                  />
                </InputField>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold rounded-2xl shadow-xl shadow-orange-200 hover:shadow-orange-300 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-3 text-base"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending your message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
