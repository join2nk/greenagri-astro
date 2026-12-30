/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";

const images = ["/pro-1.webp", "/pro-2.jpg", "/pro-3.webp", "/pro-4.webp"];

function Collage() {
  return (
    <div className="grid w-full max-w-[500px] grid-cols-2 gap-4" data-aos="flip-left">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Rice from Green Agri Corp ${i + 1}`}
          className="h-full w-full rounded-xl object-cover shadow-md"
        />
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section className="mx-auto max-w-6xl space-y-24 px-6 py-20">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
        <div className="flex-1 space-y-6">
          <SectionHeading title="Who We Are" align="left" />
          <div className="space-y-4" data-aos="fade-right" data-aos-delay="200">
            <p className="text-lg font-semibold">
              With the largest production facility in India, we export over 300
              thousand tonnes annually to 25 different countries.
            </p>
            <p>
              We believe in keeping up with cutting-edge technology of our rice
              plant infrastructure and processing machinery. Our total
              production capacity of boiled paddy crushing is 1600 metric tons
              per day.
            </p>
            <p>
              We have developed warehouses for storing and ageing rice. For the
              domestic market, rice ageing of 1 to 2 years is done. For
              short-term storage of paddy, we use Brock Silos.
            </p>
          </div>
        </div>
        <Collage />
      </div>

      <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:gap-20">
        <Collage />
        <div className="flex-1 space-y-6">
          <SectionHeading title="A Global Network, at Local Prices." align="left" />
          <div className="space-y-4" data-aos="fade-left" data-aos-delay="200">
            <p className="text-lg font-semibold">
              With operations in 8 major ports and ICDs of India, we supply rice
              to more than 25 countries all around the world.
            </p>
            <p>
              Bangladesh, South Africa, West Africa, East Africa, the Gulf, Far
              East, Middle East, Ivory Coast and Guinea are a few of them.
            </p>
            <Button href="/production" variant="outline">
              Know More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
