export const Footer = () => {
  return (
    <footer className="w-full border-t bg-white text-center text-sm text-gray-500 dark:bg-gray-900 dark:text-gray-400">
      <div className="container mx-auto py-4">
        <p>&copy; {new Date().getFullYear()} My Website. All rights reserved.</p>
      </div>
    </footer>
  );
};
