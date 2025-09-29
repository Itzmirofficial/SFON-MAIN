import { useEffect } from 'react';
import Section from '../components/ui/Section';

const PrivacyPage = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-gray-400">Last updated: May 15, 2025</p>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-gray-400 mb-4">
              SFON Technologies LLP ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
            </p>
            <p className="text-gray-400">
              This privacy policy applies to all information collected through our website, as well as any related services, sales, marketing, or events.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">2. The Data We Collect</h2>
            <p className="text-gray-400 mb-4">
              We collect several different types of information for various purposes to provide and improve our service to you. The types of personal data we may collect include:
            </p>
            <ul className="list-disc pl-6 text-gray-400 space-y-2">
              <li>Identity Data: first name, last name, username, or similar identifier</li>
              <li>Contact Data: billing address, delivery address, email address, and telephone numbers</li>
              <li>Financial Data: payment card details (processed securely through our payment processors)</li>
              <li>Transaction Data: details about payments to and from you and other details of products and services you have purchased from us</li>
              <li>Technical Data: internet protocol (IP) address, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access our website</li>
              <li>Usage Data: information about how you use our website, products, and services</li>
            </ul>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Data</h2>
            <p className="text-gray-400 mb-4">
              We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-400 space-y-2">
              <li>To register you as a new customer</li>
              <li>To process and deliver your order</li>
              <li>To manage our relationship with you</li>
              <li>To improve our website, products/services, marketing, or customer relationships</li>
              <li>To recommend products or services that may be of interest to you</li>
              <li>To comply with legal obligations</li>
            </ul>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
            <p className="text-gray-400 mb-4">
              We have implemented appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.
            </p>
            <p className="text-gray-400">
              We have put in place procedures to deal with any suspected personal data breach and will notify you and any applicable regulator of a breach where we are legally required to do so.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">5. Your Legal Rights</h2>
            <p className="text-gray-400 mb-4">
              Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-400 space-y-2">
              <li>Request access to your personal data</li>
              <li>Request correction of your personal data</li>
              <li>Request erasure of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request restriction of processing your personal data</li>
              <li>Request transfer of your personal data</li>
              <li>Right to withdraw consent</li>
            </ul>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">6. Contact Us</h2>
            <p className="text-gray-400">
              If you have any questions about this privacy policy or our privacy practices, please contact us at:
            </p>
            <div className="mt-4 p-6 bg-dark-800 rounded-lg">
              <p className="text-gray-300">SFON Technologies LLP</p>
              <p className="text-gray-300">#8-1-347 to 351, Unit 5, 4th Floor, Shaikpet Road Tolichowki</p>
              <p className="text-gray-300">Hyderabad, Telangana -500008</p>
              <p className="text-gray-300">Email: info@sfontechnologies.com</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default PrivacyPage;