export function Footer() {
  return (
    <footer className="bg-white border-t border-navy/[0.06] py-10">
      <div className="container-px max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-navy">
          Info<span className="text-blue-700">Cards</span>
        </span>
        <p className="text-xs text-ink/40 text-center sm:text-right">
          © {new Date().getFullYear()} InfoCards. Todos os direitos reservados. Este
          produto não possui qualquer vínculo com bancas organizadoras de concurso.
        </p>
      </div>
    </footer>
  );
}
