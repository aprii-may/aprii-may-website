import type { Metadata } from "next";

export const metadata: Metadata = { title: "Work | April" };

export default function Work() {
  return (
    <>
      <h1 className="text-3xl font-bold">Work</h1>
      <p className="mt-3 text-lg lg:text-[1.375rem] lg:leading-[1.875rem]">
        Add your projects here.
      </p>
    </>
  );
}
