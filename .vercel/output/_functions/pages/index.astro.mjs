import { e as createComponent, m as maybeRenderHead, k as renderScript, r as renderTemplate, g as addAttribute, l as renderHead, n as renderComponent, h as createAstro } from '../chunks/astro/server_BCqdIzWZ.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$ContactForm = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<form id="contactForm" class="contact-form" data-astro-cid-svshx33u> <div class="form-group" data-astro-cid-svshx33u> <label for="name" data-astro-cid-svshx33u>Name</label> <input type="text" id="name" name="name" required placeholder="Your full name" data-astro-cid-svshx33u> </div> <div class="form-group" data-astro-cid-svshx33u> <label for="email" data-astro-cid-svshx33u>Email</label> <input type="email" id="email" name="email" required placeholder="your.email@example.com" data-astro-cid-svshx33u> </div> <div class="form-group" data-astro-cid-svshx33u> <label for="subject" data-astro-cid-svshx33u>Subject</label> <input type="text" id="subject" name="subject" required placeholder="What is this about?" data-astro-cid-svshx33u> </div> <div class="form-group" data-astro-cid-svshx33u> <label for="message" data-astro-cid-svshx33u>Message</label> <textarea id="message" name="message" required rows="5" placeholder="Your message here..." data-astro-cid-svshx33u></textarea> </div> <button type="submit" class="submit-btn" data-astro-cid-svshx33u>Send Message</button> <div id="formStatus" class="form-status" data-astro-cid-svshx33u></div> </form>  ${renderScript($$result, "/tmp/aralechan-website/src/components/ContactForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "/tmp/aralechan-website/src/components/ContactForm.astro", void 0);

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  return renderTemplate`<html lang="en" data-astro-cid-j7pv25f6> <head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" href="/favicon.ico"><meta name="viewport" content="width=device-width"><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>aralechan.com - Coming Soon</title>${renderHead()}</head> <body data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <header data-astro-cid-j7pv25f6> <h1 data-astro-cid-j7pv25f6>aralechan.com</h1> <p class="subtitle" data-astro-cid-j7pv25f6>Coming Soon</p> </header> <div class="content" data-astro-cid-j7pv25f6> <div class="description" data-astro-cid-j7pv25f6> <p data-astro-cid-j7pv25f6>Welcome to aralechan.com - We're building something amazing.</p> <p data-astro-cid-j7pv25f6>Get in touch with us using the form below:</p> </div> ${renderComponent($$result, "ContactForm", $$ContactForm, { "data-astro-cid-j7pv25f6": true })} </div> </div> </body></html>`;
}, "/tmp/aralechan-website/src/pages/index.astro", void 0);

const $$file = "/tmp/aralechan-website/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
