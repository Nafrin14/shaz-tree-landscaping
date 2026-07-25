import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight,
} from "react-icons/fi";

function Footer() {
  const services = [
    "Tree Removal",
    "Tree Trimming",
    "Stump Grinding",
    "Emergency Tree Service",
    "Landscaping",
  ];

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Blog", id: "blog" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-emerald-950 text-white">

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-16
        grid
        md:grid-cols-2
        lg:grid-cols-4
        gap-10
        "
      >

        {/* Brand */}

        <div>
          <h2 className="text-2xl font-black text-emerald-200">
            Shaz Tree
            <br />
            & Landscaping
          </h2>

          <p className="mt-5 text-emerald-100 leading-relaxed">
            Professional tree care and landscaping
            solutions designed to keep your property
            safe, beautiful, and healthy.
          </p>
        </div>


        {/* Quick Links */}

        <div>
          <h3 className="text-xl font-bold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="
                  text-emerald-100
                  hover:text-white
                  transition
                  "
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>


        {/* Services */}

        <div>
          <h3 className="text-xl font-bold mb-5">
            Services
          </h3>

          <ul className="space-y-3 text-emerald-100">

            {services.map((item, index) => (
              <li
                key={index}
                className="
                flex
                items-center
                gap-2
                "
              >
                <FiArrowRight className="text-emerald-300" />

                {item}
              </li>
            ))}

          </ul>
        </div>


        {/* Contact */}

        <div>
          <h3 className="text-xl font-bold mb-5">
            Contact
          </h3>

          <div className="space-y-4 text-emerald-100">

            <p className="flex items-center gap-3">
              <FiPhone className="text-emerald-300" />
              716-321-5999
            </p>


            <p className="flex items-center gap-3">
              <FiMail className="text-emerald-300" />
              
            </p>


            <p className="flex items-center gap-3">
              <FiMapPin className="text-emerald-300" />
              9950 county rd Clarence, Buffalo, New York
            </p>

          </div>
        </div>

      </div>


      {/* Bottom Footer */}

      <div
        className="
        border-t
        border-emerald-800
        py-6
        "
      >

        <div
          className="
          max-w-7xl
          mx-auto
          px-6
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          "
        >

          <p
            className="
            text-emerald-200
            text-sm
            text-center
            "
          >
            © {new Date().getFullYear()} Shaz Tree & Landscaping.
            All Rights Reserved.
          </p>


          {/* Legal Links */}

          <div
            className="
            flex
            items-center
            gap-6
            text-sm
            "
          >

            <a
              href="/privacy"
              className="
              text-emerald-200
              hover:text-white
              transition
              "
            >
              Privacy Policy
            </a>


            <a
              href="/terms"
              className="
              text-emerald-200
              hover:text-white
              transition
              "
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;