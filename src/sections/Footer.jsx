const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-[#F6A64F]/10 to-[#ac573f]/10 text-[#b56141] text-center px-5 py-6 border-t border-[#fce8d4]">
      <p className="text-sm">
        &copy; {currentYear} Subramaniyam Gajanthan. All rights reserved.
      </p>
      <p className="text-xs text-gray-400 mt-1">
        Built with React & Tailwind CSS
      </p>
    </footer>
  );
};

export default Footer;
