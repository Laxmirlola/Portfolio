import Button from "./Button";
import { contactEmail, socialMedia } from "@/data";
import Reveal from "./ui/Reveal";

const Contact = () => {
  return (
    <section
      className="w-full py-20 sm:py-40 justify-center flex items-center z-20"
      id="contact"
    >
      <div className="flex flex-col items-center text-center">
        <Reveal>
          <h2>
            Contact{" "}
            <span className=" bg-gradient-to-r from-purple to-red-700 bg-clip-text text-transparent">
              me.
            </span>
          </h2>
        </Reveal>

        <a
          className="mt-10"
          href={`mailto:${contactEmail}?subject=Let's%20Connect&body=Hi%20Laxmirlola`}
        >
          <Button
            title="Let's connect"
            icon={<img src="assets/send.svg" />}
            position="right"
          />
        </a>

        <p className="mt-8 opacity-80">
          Open to full-time Software Engineer and Full Stack roles (2026 batch).
        </p>
        <a
          href={`mailto:${contactEmail}`}
          className="mt-3 font-bold text-lg sm:text-2xl hover:underline break-all"
        >
          {contactEmail}
        </a>
        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 opacity-80">
          <a href={socialMedia[1].link} target="_blank" rel="noopener noreferrer" className="hover:underline">
            linkedin.com/in/laxmirlola-behera
          </a>
          <a href={socialMedia[0].link} target="_blank" rel="noopener noreferrer" className="hover:underline">
            github.com/Laxmirlola
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
