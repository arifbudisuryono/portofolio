import Header from "./Header";

const Page = ({ children, className = "" }) => (
  <>
    <Header />
    <main className={`container pb-20 ${className}`}>{children}</main>
  </>
);

export default Page;
