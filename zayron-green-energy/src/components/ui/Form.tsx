import { api } from "@/lib/api";
import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
export function Form({
  initial = "Contact",
  fixed = false,
}: {
  initial?: string;
  fixed?: boolean;
}) {
  const [type, set] = useState(initial),
    [msg, say] = useState(""),
    [busy, wait] = useState(false);
  const newsletter = initial === "Newsletter";
  const project = new URLSearchParams(location.search).get("project") || "";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    wait(true);
    say("");
    try {
      await api("enquiries", "POST", {
        ...Object.fromEntries(new FormData(form)),
        type,
      });
      form.reset();
      say(
        newsletter
          ? "Thank you for subscribing."
          : "Thank you. Your enquiry has been received.",
      );
    } catch (e) {
      say(e instanceof Error ? e.message : "Unable to send. Please try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <form className={newsletter ? "subscribe" : "enquiry"} onSubmit={submit}>
      {!newsletter && (
        <>
          <h3>
            {fixed
              ? type === "Landowner"
                ? "Register a site"
                : type + " enquiry"
              : "Send an enquiry"}
          </h3>
          {!fixed && (
            <label className="full">
              Enquiry type
              <select
                value={type}
                onChange={(e) => {
                  set(e.target.value);
                  say("");
                }}
              >
                {[
                  "Contact",
                  "Partnership",
                  "Investor",
                  "Landowner",
                  "Project",
                ].map((t) => (
                  <option key={t} value={t}>
                    {t === "Contact" ? "General enquiry" : t}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              placeholder="Your name"
              maxLength={160}
              required
              pattern=".*\S.*"
            />
          </label>
          <label>
            Phone <span>(optional)</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              maxLength={160}
              placeholder="Phone number"
            />
          </label>
          {type === "Landowner" && (
            <label className="full">
              Land location
              <input
                name="location"
                maxLength={160}
                placeholder="Village, district and state"
                required
              />
            </label>
          )}
        </>
      )}
      <label className="full">
        {!newsletter && "Email address"}
        <input
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Email address"
          placeholder={newsletter ? "Email address" : "you@company.com"}
          maxLength={254}
          required
        />
      </label>
      <input hidden name="website" autoComplete="off" />
      {!newsletter && (
        <label className="full">
          Message
          <textarea
            name="message"
            maxLength={3000}
            required
            rows={4}
            placeholder="How can we help?"
            defaultValue={
              project ? "I would like to learn more about " + project + "." : ""
            }
          />
        </label>
      )}
      <button
        className="btn"
        aria-label={newsletter ? "Subscribe" : "Send enquiry"}
        disabled={busy}
      >
        {!newsletter && (busy ? "Sending…" : "Send enquiry")}
        <ArrowRight />
      </button>
      <span role="status" className="full">
        {msg}
      </span>
    </form>
  );
}
