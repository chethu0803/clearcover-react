import React from "react";

import { Link } from "react-router-dom";

import HeaderNav from "../../components/HeaderNav";
import MobileNav from "../../components/MobileNav";
import Insurance from "../Insurance";
import ContactUs from "../ContactUs";
import Footer from "../Footer";
import Social from "../../assets/Social interaction-bro 1.png";

function GroupHealthInsurance() {
  return (
    <div>
      <div className="hidden md:block">
        <HeaderNav />
      </div>
      <div className="md:hidden">
        <MobileNav />
      </div>
      <div id="newBtn"></div>
      <section className="pt-6 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 bg-gradient-to-b from-sky-100 to-white">
        <div className="mx-8 lg:mx-20 md:mt-40">
          <p className="text-gray-500 font-sans">
            <Link to="/" className="text-md font-sans text-gray">
              Home &gt;&nbsp;
            </Link>
            <Link to="/" className="text-md font-sans text-gray">
              Insurance &gt;&nbsp;
            </Link>
            <Link
              to="/group-health-insurance"
              className="text-md font-sans text-gray"
            >
              Group Health Insurance
            </Link>
          </p>
          <p className="font-sans text-4xl text-zinc-700 my-4">
            Group Health Insurance
          </p>
          <p className="leading-relaxed my-4 font-sans text-sm text-zinc-700 font-medium">
            Group Health Insurance provides comprehensive medical coverage to a
            group of <br /> individuals, typically employees of a company. It
            includes benefits such as <br /> hospitalization, outpatient care,
            and preventive services.
          </p>
          <button className="my-4 w-20 bg-green-600 md:w-32 h-10 text-slate-50 text-sm rounded-full">
            Get Quote
          </button>
          <p className=" my-4 font-sans font-normal text-zinc-700 text-xl">
            Example:
          </p>
          <p className="leading-relaxed font-sans text-zinc-700 text-sm font-medium">
            XYZ Corporation's Group Health Insurance covers routine check-ups,
            prescription <br /> medications, and emergency medical services for
            its 500 employees and their <br /> families.
          </p>
        </div>
        <div className="mx-8 xl:mx-20 lg:mx-5 xl:mt-20 lg:mt-40 mt-20">
          <div>
            <img
              className="lg:w-4/5"
              src={Social}
              alt="Social-Interaction.png"
            />
          </div>
          <div>
            <p className="my-4 font-sans font-medium text-zinc-700 text-xl">
              Key Highlights:
            </p>
            <div>
              <ul className="list-disc text-zinc-700 list-inside text-sm">
                <li className="font-sans my-2 font-medium">
                  Encourages employee well-being, leading to increased
                  productivity.
                </li>
                <li className="font-sans my-2 font-medium">
                  Enhances employee retention by offering attractive healthcare
                  benefits.
                </li>
                <li className="font-sans my-2 font-medium">
                  Group rates often result in cost savings for both employers
                  and employees.
                </li>
                <li className="font-sans my-2 font-medium">
                  Tax advantages for the employer, making it a strategic
                  investment in human capital
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section>
        <Insurance />
        <div>
          <ContactUs />
        </div>
        <Footer />
      </section>
    </div>
  );
}

export default GroupHealthInsurance;
