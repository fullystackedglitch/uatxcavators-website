import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const BecomeASponsor = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.firstName && formData.email) {
      setIsLoading(true);
      setError("");

      try {
        // EmailJS configuration - you'll need to replace these with your actual values
        const serviceID = "service_xlgk5m8"; // Replace with your EmailJS service ID
        const templateID = "template_lns1d0o"; // Replace with your EmailJS template ID
        const publicKey = "3n_qCSkkYpkCgLm_p"; // Replace with your EmailJS public key

        const templateParams = {
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          company: formData.company,
          to_email: "uatxcavators@gmail.com",
          subject: `New Sponsorship Inquiry${
            formData.company ? ` from ${formData.company}` : ""
          }`,
          message: `New Sponsorship Inquiry

Contact Information:
- Name: ${formData.firstName} ${formData.lastName}
- Email: ${formData.email}${
            formData.company ? `\n- Company: ${formData.company}` : ""
          }

Please follow up with this potential sponsor regarding our sponsorship tiers and opportunities.

Best regards,
UATXcavators Website`,
        };

        await emailjs.send(serviceID, templateID, templateParams, publicKey);
        setIsSubmitted(true);
      } catch (error) {
        console.error("EmailJS Error:", error);
        setError(
          "Failed to send email. Please try again or contact us directly at uatxcavators@gmail.com"
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  const tiers = [
    {
      name: "Groundhog  Supporter",
      contribution: "$100-$500",
      benefits: [
        "Handwritten thank-you note signed by team members",

        "Your logo and contribution listed on our website under the Groundhog tier",
        "Public shoutout and updates about our progress on X",

        "Optional tax acknowledgment letter",
      ],
    },
    {
      name: "Tunnel Boring Machine  Partner",
      contribution: "$500-$1,500",
      benefits: [
        "All Groundhog benefits, plus:",
        "A custom demo video clip featuring your product and a team shoutout",
        "Your logo on the TBM side panel, visible in PR photos and field shots",
        "Inclusion in our Sponsor Engineering Postmortem & Data Summary PDF",
        "A personalized field test photo showcasing your component in action",
        "Mention in our widely shared resource guide",
      ],
    },
    {
      name: "Shai Hulud  Founding Sponsor",
      contribution: "$1,500+",
      benefits: [
        "All TBM Partner benefits, plus:",
        "Your logo featured on the field ops sponsor banner",
        "Your logo on the TBM side panel, visible in PR photos and field shots",
        "A one-page internal report formally recommending your product to faculty and procurement contacts for future university purchasing",
        "Invitation to a private team Q&A and product feedback session with our engineering leads",
      ],
    },
  ];

  if (isSubmitted) {
    return (
      <section className="sponsor-section">
        <div className="sponsor-content">
          <h2 className="sponsor-title">Thank you, {formData.firstName}!</h2>
          <p className="sponsor-subtitle">
            We have received your sponsorship inquiry
            {formData.company ? ` for ${formData.company}` : ""} and will be in
            touch soon at {formData.email}.
          </p>

          <div className="sponsor-contact">
            <p>
              Questions? Email us directly at:
              <a href="mailto:uatxcavators@gmail.com" className="sponsor-email">
                uatxcavators@gmail.com
              </a>
            </p>
            <button onClick={() => setIsSubmitted(false)} className="back-btn">
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sponsor-section">
      <div className="sponsor-content">
        <h2 className="sponsor-title">Become a Sponsor</h2>
        <p className="sponsor-subtitle">
          Help us build the future of tunneling. Join our mission to prove that
          grit beats prestige.
        </p>

        {/* Sponsorship Tiers Display */}
        <div className="tiers-container">
          {tiers.map((tier, index) => (
            <div key={index} className="tier-card">
              <div className="tier-header">
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-contribution">{tier.contribution}</p>
              </div>
              <div className="tier-benefits">
                <h4>Benefits:</h4>
                <ul>
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="sponsor-form-section">
          <h3 className="form-title">Interested in Sponsoring?</h3>
          <p className="form-subtitle">
            Fill out the form below and we will reach out to you with more
            details.
          </p>

          <form onSubmit={handleSubmit} className="sponsor-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your first name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="Enter your company name (optional)"
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Sponsorship Inquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BecomeASponsor;
