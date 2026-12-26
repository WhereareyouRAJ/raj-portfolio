import { content } from '../content';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import Contours from '../components/Contours';
import ContactForm from '../components/ContactForm';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons';
import RichText from '../components/RichText';

export default function Contact() {
  const { linkedin, github, email, formKey } = content.contact;
  return (
    <section id="contact" data-scene="#08090a" aria-labelledby="contact-title" className="relative isolate scroll-mt-20 overflow-hidden pb-28 pt-24 md:pb-40 md:pt-32">
      <Contours preset="section" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className={formKey ? 'grid items-start gap-12 lg:grid-cols-12 lg:gap-10' : ''}>
          <Reveal className={formKey ? 'min-w-0 lg:col-span-6' : ''}>
            {/* "INFRASTRUCTURE" is one long word: size it so it always fits its column. */}
            <h2
              id="contact-title"
              className={`display max-w-5xl text-snow ${
                formKey ? 'text-[clamp(1.75rem,7.6vw,4.5rem)] lg:text-[clamp(2.25rem,3.2vw,3rem)]' : 'text-[clamp(1.75rem,7.6vw,7rem)]'
              }`}
            >
              {content.contactSection.heading}
            </h2>
            <p className="mt-8 max-w-[52ch] text-[1.0625rem] text-fog md:text-lg"><RichText text={content.contactSection.text} /></p>
            <ul className="mt-10 flex flex-wrap gap-3">
              <li>
                <Button href={linkedin} target="_blank" rel="noreferrer" variant="solid" icon={<LinkedInIcon className="h-4 w-4" />}>
                  LinkedIn
                </Button>
              </li>
              {email && (
                <li>
                  <Button href={`mailto:${email}`} icon={<MailIcon className="h-4 w-4" />}>
                    Email me
                  </Button>
                </li>
              )}
              <li>
                <Button href={github} target="_blank" rel="noreferrer" icon={<GitHubIcon className="h-4 w-4" />}>
                  GitHub
                </Button>
              </li>
            </ul>
          </Reveal>
          {formKey && (
            <Reveal className="min-w-0 lg:col-span-6" delay={0.08}>
              <ContactForm accessKey={formKey} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
