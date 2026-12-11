"use client";

export default function Newsletter() {
  function handleSubmit(e) {
    e.preventDefault();
  }

  

  return (
    <section className="mx-auto w-[90%] max-w-2xl py-16  text-center">
      <h2 className="text-2xl font-bold leading-snug md:text-3xl">In publishing and graphic design, Lorem Ipsum is a place</h2>
      <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-dark/70">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </p>

      {/** form  */}

      <form onSubmit={handleSubmit}
      className="mx-auto mt-8 flex max-w-xs gap-2">
        <input
        type="email"
        placeholder="Email"
        aria-label="Email address"
        className="min-w-0 flex-1 rounded border border-dark/20 px-3 py-2 text-xs focus:border-brand focus:outline-none"
        />
        <button  type="submit"
        className=" text-xs font-semibold text-dark px-5 rounded bg-brand">
          Subscribe
          </button>

      </form>

    </section>
  );
}
