import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact | April" };

export default function Contact() {
  return (
    <>
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-3 text-lg lg:text-[1.375rem] lg:leading-[1.875rem]">
        Add your contact details here.
      </p>
    </>
  );
}
