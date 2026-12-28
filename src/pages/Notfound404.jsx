import { Link } from "react-router-dom";
import Page from "../components/Layouts/Page";

const Notfound = () => (
  <Page className="flex flex-col items-center gap-6 md:min-h-[75vh] md:flex-row md:gap-14">
    <img src="/image/404.webp" alt="" width="600" height="600" className="w-64 md:w-[420px]" />
    <div className="text-center md:text-left">
      <h1 className="text-4xl font-semibold text-primary md:text-5xl">Page not found</h1>
      <p className="mt-4 mb-8 text-lg text-slate-300">The link may be wrong, or the page has moved.</p>
      <Link to="/" className="btn btn-solid">
        Back to home
      </Link>
    </div>
  </Page>
);

export default Notfound;
