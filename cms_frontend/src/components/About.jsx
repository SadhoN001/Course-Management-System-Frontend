import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-6 flex flex-col items-center text-white">

      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">
        About MyGuru
      </h1>

      {/* Professional Description */}
      <p className="text-white text-sm md:text-lg mb-12 text-justify max-w-[80%] mx-auto leading-relaxed">
        <span className="font-semibold">MyGuru</span> is a modern online learning platform designed to provide a seamless educational experience for both students and instructors. Our mission is to empower learners with access to quality courses while giving instructors the tools they need to create, manage, and deliver content effectively. Students can explore a wide range of courses, track their learning progress, and complete lessons at their own pace, ensuring a flexible and personalized learning journey. Instructors benefit from intuitive course management features, analytics, and the ability to engage learners directly. At MyGuru, we are committed to making learning accessible, efficient, and enjoyable. Our vision is to connect knowledge with opportunity, fostering a community of lifelong learners and passionate educators.
      </p>

      {/* Creator / Contact Card */}
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-xl max-w-md mx-auto text-center transition-transform hover:scale-105 duration-300">
        
        {/* Profile Image */}
        <img
          src="https://res.cloudinary.com/dzxedt25u/image/upload/v1772691828/sadhon_kl8c2x.jpg"
          alt="Sadhon Kumar Dev"
          className="w-32 h-32 rounded-full border-4 border-white mb-4 object-cover shadow-lg"
        />

        {/* Name & Role */}
        <h2 className="text-2xl md:text-3xl font-bold mb-1 text-white">
          Sadhon Kumar Dev
        </h2>
        <p className="text-white/80 mb-3 text-sm md:text-base">
          Creator & Developer of <span className="font-semibold">MyGuru</span>
        </p>

        {/* Email */}
        <a
          href="mailto:skdsadhon@gmail.com"
          className="text-white/90 mb-4 text-sm md:text-base hover:underline transition-colors"
        >
          📧 skdsadhon@gmail.com
        </a>

        {/* Footer Text */}
        <p className="text-white/70 italic text-sm md:text-base mt-2 text-center">
          Designed with passion to empower learners and inspire educators worldwide
        </p>
      </div>
    </div>
  );
};

export default About;