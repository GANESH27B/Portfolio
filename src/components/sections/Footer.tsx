export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container mx-auto max-w-7xl py-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-foreground/60">
          &copy; {currentYear} Bommidi Ganesh. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
