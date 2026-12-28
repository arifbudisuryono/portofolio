import Page from "../components/Layouts/Page";
import CTA from "../components/Layouts/CTA";
import Form from "../components/Layouts/Form";

const Contact = () => (
  <Page className="grid gap-10 lg:grid-cols-2 lg:gap-16">
    <div>
      <h1 className="pt-6 text-4xl font-semibold text-primary md:text-5xl">Get in touch</h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">
        For work or partnership enquiries, send me a WhatsApp message or an email.
      </p>
      <CTA />
    </div>
    <div className="lg:pt-6">
      <Form />
    </div>
  </Page>
);

export default Contact;
