import { content } from '../content';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import Contours from '../components/Contours';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons';
import { withBase } from '../lib/device';
import RichText from '../components/RichText';

export default function Contact() {
  const { linkedin, github, email } = content.contact;
  return (
    <section id="contact" data-scene="#08090a" aria-labelledby="contact-title" className="relative isolate scroll-mt-20 overflow-hidden pb-28 pt-24 md:pb-40 md:pt-32">
      <Contours preset="section" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 id="contact-title" className="display max-w-5xl text-[clamp(2.75rem,8vw,7rem)] text-snow">
            {content.contactSection.heading}
          </h2>
          <p className="mt-8 max-w-[52ch] text-[1.0625rem] text-fog md:text-lg"><RichText text={content.contactSection.text} /></p>
          <ul className="mt-10 flex flex-wrap gap-3">
            <li>
              <Button href={linkedin} target="_blank" rel="noreferrer" variant="solid" icon={<LinkedInIcon className="h-4 w-4" />}>
                LinkedIn
              </Button>
            </li>
            <li>
              <Button href={github} target="_blank" rel="noreferrer" icon={<GitHubIcon className="h-4 w-4" />}>
                GitHub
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
              <Button href={withBase(content.resumeFile)} download icon={<FileIcon className="h-4 w-4 text-fog" />}>
                Download resume
              </Button>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
