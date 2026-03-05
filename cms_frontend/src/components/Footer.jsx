import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-6">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* About */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              MyGuru
            </h2>
            <p className="text-sm text-gray-400">
              A modern platform for students and instructors to manage courses,
              lessons, and enrollments easily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/course-list" className="hover:text-white transition">
                  Courses
                </a>
              </li>
              <li>
                <a href="/my-learning" className="hover:text-white transition">
                  My Enrollments
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Contact
            </h3>

            <p className="text-sm text-gray-400 mb-2">
              Email:  <a
              href="mailto:skdsadhon@gmail.com"
              className="text-blue-400 hover:text-blue-300 transition"
            >
              skdsadhon@gmail.com
            </a>
            </p>

          

            <p className="text-sm text-gray-400 mt-4">
              Chittagong, Bangladesh
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} MyGuru. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;