export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 border-t border-primary-700 py-2 text-sm text-center text-primary-200">
      <p>&copy; {year} Thea Nordhøy Kristensen</p>
    </footer>
  );
}
