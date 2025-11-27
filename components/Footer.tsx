import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
       
  {/* Human touch: subtle friendly message */}
  <p className="text-m text-gray-600 dark:text-gray-400 text-center md:text-left">
  <i>Built thoughtfully, one app at a time.</i>
        </p>
        <div className="flex space-x-4 text-m">
          <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-bold">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-bold">
            Contact
          </Link>
          <a href="mailto:hi@blumbini.com" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-bold">
            Email
          </a>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center md:text-left">
          &copy; {new Date().getFullYear()} Blumbini. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
