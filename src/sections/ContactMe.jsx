import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { IoMdMail, IoMdPhonePortrait } from "react-icons/io";
import { MdOutlineSend } from "react-icons/md";
import { ABOUT_ME } from "../utils/data";
import ContactInfoCard from "../components/ContactInfoCard";

const ContactMe = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setStatus("success");
      setFormData({ fullname: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setErrorMessage(
        "Failed to send message. Please try again or email me directly at " +
          ABOUT_ME.email +
          ".",
      );
      setTimeout(() => setStatus("idle"), 8000);
    }
  };

  return (
    <section id="contact" className="bg-[#fffcfb] py-16">
      <div className="container mx-auto px-8">
        <div className="w-full lg:w-[60vw] mx-auto text-center mb-12">
          <h4 className="section-title text-[28px] md:text-[32px]">
            Contact Me
          </h4>
          <p className="text-sm text-gray-600 mt-4 leading-6 max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? Feel free to reach
            out — I'm always open to new opportunities.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-16 mt-8 max-w-5xl mx-auto">
          <div>
            <ContactInfoCard icon={<IoMdMail />} text={ABOUT_ME.email} />
            <ContactInfoCard
              icon={<IoMdPhonePortrait />}
              text={ABOUT_ME.phone}
            />
          </div>
          <div>
            <h5 className="md:hidden text-[#b56141] text-lg font-medium mt-4 pb-5">
              Send a Message
            </h5>

            {status === "success" ? (
              <div
                className="bg-green-50 border border-green-200 rounded-2xl px-5 py-8 text-center animate-[fadeIn_0.3s_ease-out]"
                role="alert"
              >
                <span className="text-3xl block mb-3">✅</span>
                <p className="text-sm font-medium text-green-800">
                  Message sent successfully! I'll get back to you soon.
                </p>
              </div>
            ) : status === "error" ? (
              <div
                className="bg-red-50 border border-red-200 rounded-2xl px-5 py-8 text-center animate-[fadeIn_0.3s_ease-out]"
                role="alert"
              >
                <span className="text-3xl block mb-3">❌</span>
                <p className="text-sm font-medium text-red-800">
                  {errorMessage}
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                className="flex flex-col"
                onSubmit={handleSubmit}
                noValidate
              >
                <label htmlFor="fullname" className="sr-only">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullname"
                  id="fullname"
                  placeholder="Full Name"
                  className="input-box"
                  autoComplete="name"
                  value={formData.fullname}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="email" className="sr-only">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email Address"
                  className="input-box"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  placeholder="Your Message"
                  rows={4}
                  className="input-box resize-none"
                  autoComplete="off"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="h-10 md:h-12 text-xs md:text-[14px] font-medium bg-[linear-gradient(to_right,#f4a44f,#ac573f)] text-white px-4 lg:px-10 rounded-[71px] transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg hover:cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none inline-flex items-center justify-center gap-2"
                >
                  {status === "sending" ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <MdOutlineSend className="text-sm" />
                      Send Message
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
};

export default ContactMe;
