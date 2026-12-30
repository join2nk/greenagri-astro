/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
const items = [
  { icon: "/det-2.webp", title: "State of the Art Facility", text: "With Advanced Technology & Equipment" },
  { icon: "/det-3.webp", title: "Conveniently Located", text: "for global export" },
  { icon: "/det-4.webp", title: "Commitment", text: "to Quality and Safety; FSSAI Certified" },
  { icon: "/calender.png", title: "Timely Deliveries", text: "Ensuring on-time delivery" },
];

export default function Highlights() {
  return (
    <section className="bg-cream px-6">
      <ul className="mx-auto grid max-w-6xl gap-10 py-14 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.title} className="flex items-center gap-4" data-aos="fade-up">
            <img src={item.icon} alt="" className="w-[60px] sm:w-[72px]" />
            <div>
              <h3 className="text-xl font-bold text-brand-deep sm:text-2xl">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
