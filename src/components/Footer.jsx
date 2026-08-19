export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="text-slate-500 text-sm font-medium">
          &copy; {new Date().getFullYear()} <span className="text-primary font-semibold">MediRemainder</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
