import {
  Briefcase,
  Car,
  Church,
  Coffee,
  Dumbbell,
  GraduationCap,
  Home,
  Hotel,
  Scissors,
  ShoppingBag,
  Stethoscope,
  Wrench,
} from "lucide-react";

const INDUSTRIES = [
  { icon: Coffee, label: "Cafés & restaurants" },
  { icon: Scissors, label: "Salons, barbers & spas" },
  { icon: Stethoscope, label: "Clinics & dentists" },
  { icon: Wrench, label: "Plumbers & electricians" },
  { icon: Hotel, label: "Hotels & Airbnbs" },
  { icon: GraduationCap, label: "Schools & tutors" },
  { icon: Briefcase, label: "Law & accounting firms" },
  { icon: ShoppingBag, label: "Shops & boutiques" },
  { icon: Dumbbell, label: "Gyms & fitness" },
  { icon: Car, label: "Car hire & tours" },
  { icon: Home, label: "Real estate agents" },
  { icon: Church, label: "Churches & NGOs" },
];

/** Scrolling strip naming the kinds of businesses served (good for people and for search). */
export function Industries() {
  return (
    <section
      aria-label="Businesses we build websites for"
      className="border-y border-border bg-foreground py-5 text-background"
    >
      <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]"
          >
            {INDUSTRIES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold"
              >
                <Icon className="h-5 w-5 text-highlight dark:text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
