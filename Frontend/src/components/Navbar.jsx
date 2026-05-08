import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="mb-8">
      <nav className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border border-slate-200 bg-white/80 px-6 py-5 shadow-sm backdrop-blur-sm">
        <NavLink to="/">
          <img
            alt="MongoDB logo"
            className="h-10"
            src="https://d3cy9zhslanhfa.cloudfront.net/media/3800C044-6298-4575-A05D5C6B7623EE37/4B45D0EC-3482-4759-82DA37D8EA07D229/webimage-8A27671A-8A53-45DC-89D7BF8537F15A0D.png"
          />
        </NavLink>

        <NavLink
          className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          to="/create"
        >
          Create Employee
        </NavLink>
      </nav>
    </div>
  );
}