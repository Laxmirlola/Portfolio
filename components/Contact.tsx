import Button from "./Button";
import Reveal from "./ui/Reveal";
import { contactEmail } from "@/data";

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

        <p className="mt-6 max-w-[600px] opacity-80">
          I&apos;m open to full-time developer roles. The quickest way to reach
          me is email or LinkedIn.
        </p>
        <a className="mt-4 font-semibold hover:underline" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href={`mailto:${contactEmail}?subject=Let's%20Connect&body=Hi%20Laxmirlola`}>
            <Button
              title="Email me"
              icon={<img src="/assets/send.svg" alt="" />}
              position="right"
              as="span"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/laxmirlola-behera/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              title="LinkedIn"
              icon={<img src="/assets/linkedin.svg" alt="" />}
              position="right"
              as="span"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
