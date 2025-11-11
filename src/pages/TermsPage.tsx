import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
          <p className="text-gray-600">Last updated: January 1, 2024</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing and using StreamHub ("the Platform"), you accept and agree to be bound by the terms 
              and provision of this agreement. These Terms of Service ("Terms") govern your use of the StreamHub 
              platform and services.
            </p>
            <p className="text-gray-600 mb-4">
              If you do not agree to abide by the above, please do not use this service. StreamHub reserves the 
              right to modify these terms at any time, and such modifications shall be effective immediately upon 
              posting of the modified terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
            <p className="text-gray-600 mb-4">
              StreamHub is a live streaming platform that allows users to:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
              <li>Create and broadcast live video content</li>
              <li>Connect with other users through a friends system</li>
              <li>Share content to external platforms</li>
              <li>Access RSS feeds for podcast distribution</li>
              <li>Manage their streaming content and profile</li>
            </ul>
            <p className="text-gray-600 mb-4">
              Access to certain features requires a paid subscription. The Platform is available "as is" and 
              StreamHub reserves the right to modify, suspend, or discontinue any aspect of the service at any time.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Accounts and Registration</h2>
            <p className="text-gray-600 mb-4">
              To access certain features of the Platform, you must create an account. You agree to:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
              <li>Provide accurate, current, and complete information during registration</li>
              <li>Maintain the security of your account credentials</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
            </ul>
            <p className="text-gray-600 mb-4">
              You must be at least 13 years old to use the Platform. If you are under 18, you represent that 
              you have your parent's or guardian's permission to use the Platform.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Content and Conduct</h2>
            <p className="text-gray-600 mb-4">
              You are solely responsible for the content you stream, upload, or share on the Platform. By using 
              the Platform, you agree not to:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
              <li>Upload or stream content that is illegal, harmful, or violates others' rights</li>
              <li>Engage in harassment, bullying, or abusive behavior</li>
              <li>Infringe on intellectual property rights</li>
              <li>Share content that contains malware or is intended to harm others</li>
              <li>Use the Platform for commercial purposes without authorization</li>
            </ul>
            <p className="text-gray-600 mb-4">
              StreamHub reserves the right to remove content and suspend or terminate accounts that violate 
              these guidelines.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Subscription and Payment Terms</h2>
            <p className="text-gray-600 mb-4">
              Paid subscriptions provide access to premium features including live streaming capabilities. 
              By subscribing, you agree to:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
              <li>Pay all subscription fees when due</li>
              <li>Provide accurate billing information</li>
              <li>Notify us of any changes to your payment information</li>
            </ul>
            <p className="text-gray-600 mb-4">
              Subscriptions automatically renew unless cancelled. You may cancel your subscription at any time, 
              and cancellation will take effect at the end of the current billing period.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Privacy</h2>
            <p className="text-gray-600 mb-4">
              Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect 
              your information when you use the Platform. By using the Platform, you consent to the collection 
              and use of your information in accordance with our Privacy Policy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              StreamHub shall not be liable for any direct, indirect, incidental, special, or consequential 
              damages resulting from your use of the Platform. This includes, but is not limited to, damages 
              for loss of profits, data, or other intangible losses.
            </p>
            <p className="text-gray-600 mb-4">
              The Platform is provided "as is" without warranties of any kind, either express or implied.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Termination</h2>
            <p className="text-gray-600 mb-4">
              Either party may terminate this agreement at any time. StreamHub may terminate or suspend your 
              access to the Platform for any reason, including violation of these Terms. Upon termination, 
              your right to use the Platform ceases immediately.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to Terms</h2>
            <p className="text-gray-600 mb-4">
              StreamHub reserves the right to modify these Terms at any time. We will notify users of significant 
              changes via email or through the Platform. Your continued use of the Platform after changes 
              constitutes acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about these Terms, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-900 font-medium mb-2">StreamHub Legal Team</p>
              <p className="text-gray-600">Email: legal@streamhub.com</p>
              <p className="text-gray-600">Address: 123 Creator Street, Innovation City, IC 12345</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;