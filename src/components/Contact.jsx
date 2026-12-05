import { cv } from '../data/cv';

const contactLinks = [
  { label: 'Email', value: cv.email, href: `mailto:${cv.email}` },
  { label: 'LinkedIn', value: '/in/shreyaskamath', href: cv.links.linkedin },
  { label: 'GitHub', value: '@shreyaskamathkm', href: cv.links.github },
  { label: 'Scholar', value: 'Google Scholar', href: cv.links.scholar },
];

const Contact = () => (
  <section className="contact" id="contact">
    <div className="wrap">
      <div className="contact-grid">
        <div>
          <span className="mono accent">06 // Contact</span>
          <h2>
            Build the
            <br />
            next <span>system.</span>
          </h2>
          <p className="contact-copy">
            Always glad to talk about computer vision systems, edge deployment,
            or the infrastructure that makes a model reliable in the field.
          </p>
        </div>

        <div className="contact-links">
          {contactLinks.map((link) => {
            const external = link.href.startsWith('http');

            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <span className="mono">{link.label}</span>
                <span>
                  {link.value} <span aria-hidden="true">↗</span>
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <footer className="contact-footer">
        <span>© {new Date().getFullYear()} Shreyas Kamath</span>
        <span>Blueprint / Digital CV</span>
      </footer>
    </div>
  </section>
);

export default Contact;
