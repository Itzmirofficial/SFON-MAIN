import { useEffect } from 'react';
import Section from '../components/ui/Section';

const TermsPage = () => {
  useEffect(() => {
    document.title = 'Terms of Service | SFON Technologies';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-gray-400">Last updated: May 15, 2025</p>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-gray-400 mb-4">
              Welcome to SFON Technologies LLP. These terms and conditions outline the rules and regulations for the use of our website and services.
            </p>
            <p className="text-gray-400">
              By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use SFON Technologies' website if you do not accept all of the terms and conditions stated on this page.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">2. License to Use</h2>
            <p className="text-gray-400 mb-4">
              Unless otherwise stated, SFON Technologies LLP and/or its licensors own the intellectual property rights for all material on this website. All intellectual property rights are reserved.
            </p>
            <p className="text-gray-400">
              You may view and/or print pages from the website for your own personal use subject to restrictions set in these terms and conditions.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">3. Restrictions</h2>
            <p className="text-gray-400 mb-4">
              You are specifically restricted from all of the following:
            </p>
            <ul className="list-disc pl-6 text-gray-400 space-y-2">
              <li>Publishing any website material in any other media</li>
              <li>Selling, sublicensing and/or otherwise commercializing any website material</li>
              <li>Publicly performing and/or showing any website material</li>
              <li>Using this website in any way that is or may be damaging to this website</li>
              <li>Using this website in any way that impacts user access to this website</li>
              <li>Using this website contrary to applicable laws and regulations, or in a way that causes, or may cause, harm to the website, or to any person or business entity</li>
              <li>Engaging in any data mining, data harvesting, data extracting or any other similar activity in relation to this website</li>
            </ul>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">4. Service Terms</h2>
            <p className="text-gray-400 mb-4">
              Our services are provided "as is" without any warranty or condition, express, implied or statutory. We specifically disclaim any implied warranties of title, merchantability, fitness for a particular purpose and non-infringement.
            </p>
            <p className="text-gray-400">
              SFON Technologies LLP makes no warranty that the website or services will meet your requirements, or that the service will be uninterrupted, timely, secure, or error-free.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">5. Limitation of Liability</h2>
            <p className="text-gray-400 mb-4">
              In no event shall SFON Technologies LLP, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this website, whether such liability is under contract, tort or otherwise.
            </p>
            <p className="text-gray-400">
              SFON Technologies LLP, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this website.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">6. Indemnification</h2>
            <p className="text-gray-400">
              You hereby indemnify to the fullest extent SFON Technologies LLP from and against any and all liabilities, costs, demands, causes of action, damages and expenses arising in any way related to your breach of any of the provisions of these Terms.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">7. Severability</h2>
            <p className="text-gray-400">
              If any provision of these Terms is found to be invalid under any applicable law, such provisions shall be deleted without affecting the remaining provisions herein.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">8. Variation of Terms</h2>
            <p className="text-gray-400">
              SFON Technologies LLP is permitted to revise these Terms at any time as it sees fit, and by using this website you are expected to review these Terms on a regular basis.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">9. Governing Law & Jurisdiction</h2>
            <p className="text-gray-400">
              These Terms will be governed by and interpreted in accordance with the laws of the United States, and you submit to the non-exclusive jurisdiction of the state and federal courts located in the United States for the resolution of any disputes.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
            <p className="text-gray-400">
              If you have any questions about these Terms, please contact us at:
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

export default TermsPage;