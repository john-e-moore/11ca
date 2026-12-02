import Image from "next/image";

export const metadata = { title: "About | 11 Chair Avenue" };

export default function About() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">About Me</h1>
      <div className="flex flex-col md:flex-row items-center md:space-x-8 space-y-4 md:space-y-0">
        <Image
          src="/images/kristen.jpg"
          alt="Kristen in front of a waterfall"
          width={200}
          height={267}
          className="h-auto shrink-0 rounded-2xl"
        />
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            Hi!! I’m <span className="font-semibold">Kristen</span>, the
            craftswoman behind 11 Chair Avenue!
          </p>
          <p>
            A living space that feels both cozy and lively has always been
            important to me. I want to feel homey and cheerful in the place I
            spend most of my time. I love breathing new life into well-loved
            furniture. My specialty is reupholstering chairs. Every project is a
            collaboration; I listen to your vision and use premium fabrics and
            traditional techniques to create heirloom pieces that fit perfectly
            into your space and lifestyle.
          </p>
        </div>
      </div>
      <div className="pt-4">
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <ul className="space-y-1">
          <li>
            Email: {" "}
            <a
              href="mailto:11chairavenue@gmail.com"
              className="text-blue-600 underline"
            >
              11chairavenue@gmail.com
            </a>
          </li>
          <li>
            Instagram: {" "}
            <a
              href="https://instagram.com/11chairavenue"
              className="text-blue-600 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              @11chairavenue
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
