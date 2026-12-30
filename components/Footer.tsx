export default function Footer() {
  return (
    <footer
      id="contact"
      className="overflow-hidden rounded-t-3xl bg-gradient-to-b from-[#ecebfa] to-blush"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 py-10 sm:px-8">
        <nav className="flex flex-col items-end gap-5 text-sm font-semibold uppercase">
          <a href="#studio">Service</a>
          <a href="#schedule">Article</a>
          <a href="#about">About us</a>
        </nav>
        <div className="text-sm">
          <h2 className="font-semibold uppercase">Contact Us</h2>
          <a href="tel:+12125550148" className="mt-2 block">
            +1 (212) 555-0148
          </a>
          <a href="mailto:hello@softformstudio.com" className="block">
            hello@softformstudio.com
          </a>

          <h2 className="mt-8 font-semibold uppercase">Location</h2>
          <p className="mt-2">
            120 Spring Street, SoHo,
            <br />
            New York, NY 10012, USA
          </p>
        </div>
      </div>
      <p
        aria-hidden
        className="-mb-[3vw] text-center text-[19vw] font-semibold leading-none tracking-tighter"
      >
        S<span className="text-lilac">O</span>TFORM
      </p>
    </footer>
  );
}
