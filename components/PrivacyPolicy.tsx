import React from 'react';

const PrivacyPolicy: React.FC = () => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 my-6 animate-fade-in">
        <h2 className="text-3xl font-bold text-center mb-6 text-primary dark:text-primary-dark">Privacy Policy</h2>
        <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <p><strong>Last Updated: July 29, 2024</strong></p>
            <p>Your privacy is important to us. It is this app's policy to respect your privacy regarding any information we may collect from you.</p>
            <h3 className="text-xl font-semibold mt-4">Information We Collect</h3>
            <p>This application is designed to be a simple recipe viewer. We do not personally collect, store, or transmit any personal data from your device. The app fetches recipe data from a public Google Sheet, and no user-specific information is logged or tracked by us in this process.</p>
            <h3 className="text-xl font-semibold mt-4">Third-Party Services</h3>
            <p>The app relies on Google Sheets to provide content. Google may collect data according to its own privacy policy. We are not responsible for the data practices of third-party services.</p>
            <h3 className="text-xl font-semibold mt-4">Changes to This Policy</h3>
            <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>
        </div>
    </div>
);

export default PrivacyPolicy;
