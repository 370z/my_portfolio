export default function Footer() {
  const year = new Date().getFullYear()

  return (
         <footer className="border-t border-slate-800 py-8 text-center text-slate-400 text-sm">
        <p>© {year} Patcharapong Rattanakhammon. All rights reserved.</p>
      </footer>
  )
}
