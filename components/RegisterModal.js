"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";

function Field({ label, name, type = "text", placeholder, className = "" }) {
  return (
    <label className={`flex flex-col gap-1 ${className}`}>
      <span className="text-[10px] font-semibold text-dark/70">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="rounded bg-gray-100 px-3 py-2 text-xs placeholder:text-dark/40 focus:outline-none focus:ring-2 focus:ring-brand"
      />
    </label>
  );
}

export default function RegisterModal({ open, onClose }) {
  // Close on Escape and stop the page behind from scrolling
  useEffect(() => {
    //If open is false (the modal is closed), the hook exits immediately and does nothing.
    if (!open) return;

    //When open becomes true, React attaches a keyboard listener to the entire webpage. Every time a key is pressed (keydown), onKey checks if that key is "Escape". If it is, it calls onClose() to close the modal.

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    //This freezes the main page behind the modal so the user can't accidentally scroll the background website while looking at the popup.
    document.body.style.overflow = "hidden";

    /**As soon as open changes back to false (or the component disappears from the screen), React runs this block to:
• Remove the keyboard listener so it stops watching keystrokes in the background (preventing memory leaks).
• Reset overflow back to normal ("") so the user can scroll the page again. */
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log(data); // send to your backend later
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 text-dark shadow-2xl md:p-10"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-gray-100"
        >
          <FiX size={18} />
        </button>

        <h2
          id="register-title"
          className="mb-6 text-center text-sm font-bold uppercase tracking-wide"
        >
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="First Name"
              name="firstName"
              placeholder="First name"
            />
            <Field label="Last Name" name="lastName" placeholder="Last name" />
            <Field
              label="Email"
              name="email"
              type="email"
              placeholder="Email"
            />
            <Field
              label="Phone"
              name="phone"
              type="tel"
              placeholder="Phone number"
            />
            <Field label="City" name="city" placeholder="City" />
            <Field label="Country" name="country" placeholder="Country" />
          </div>

          <Field label="Address" name="address" placeholder="Address" />
          <Field
            label="Website or social link"
            name="link"
            placeholder="https://"
          />

          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-dark/70">
              Description
            </span>
            <textarea
              name="description"
              rows={4}
              className="resize-none rounded bg-gray-100 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-dark/70">
              Image
            </span>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="rounded bg-gray-100 px-3 py-2 text-xs file:mr-3 file:rounded file:border-0 file:bg-brand file:px-3 file:py-1.5 file:text-[10px] file:font-semibold file:text-dark"
            />
          </label>

          <button
            type="submit"
            className="mx-auto mt-2 block w-44 rounded bg-brand py-2.5 text-xs font-bold text-dark hover:opacity-90"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
