import React from 'react';

const Contact: React.FC = () => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 my-6 text-center animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 text-primary dark:text-primary-dark">Contact Us</h2>
        <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <p>Have questions or feedback? We'd love to hear from you!</p>
            <p>Please reach out to us via email:</p>
            <a href="mailto:support@recipeapp.com" className="text-primary dark:text-primary-dark font-bold text-lg hover:underline">
                support@recipeapp.com
            </a>
            <p className="mt-4">We'll do our best to get back to you as soon as possible.</p>
        </div>
    </div>
);

export default Contact;
