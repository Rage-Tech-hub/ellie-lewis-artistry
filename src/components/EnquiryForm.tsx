import { useState, type ChangeEvent, type FormEvent } from "react";
import { BUSINESS } from "../content";
import { track } from "../track";

type Fields = { name: string; contact: string; when: string; job: string };

const inputClass =
  "mt-1.5 block w-full rounded-md border-2 border-ink bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted focus:border-ink";

export default function EnquiryForm() {
  const [data, setData] = useState<Fields>({ name: "", contact: "", when: "", job: "" });
  const [started, setStarted] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const onFocus = () => {
    if (!started) {
      setStarted(true);
      track("form_start", { form: "check_my_date" });
    }
  };

  /*
    TODO (owner/dev): there is no server behind this page yet.
    On submit we open the visitor's email app with the details filled in,
    addressed to Ellie's real email. Replace this with a form service
    (Formspree, Netlify Forms, Basin, etc.) so enquiries arrive without
    depending on the visitor's email app.
  */
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    track("form_submit", { form: "check_my_date" });
    track("generate_lead", { form: "check_my_date" });
    const subject = `Booking enquiry: ${data.when}`;
    const body = [
      `Name: ${data.name}`,
      `Email or phone: ${data.contact}`,
      `Date and place: ${data.when}`,
      "",
      "The job:",
      data.job,
    ].join("\n");
    setSent(true);
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (sent) {
    return (
      <div className="rounded-xl border-2 border-ink bg-white p-6 text-ink" role="status" aria-live="polite">
        <h3 className="font-display text-xl uppercase">One last step</h3>
        <p className="mt-3 leading-relaxed">
          Thanks{data.name ? `, ${data.name.split(" ")[0]}` : ""}. Your email app should now open with your details
          ready. <strong>Press send to finish.</strong>
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Nothing opened? Email{" "}
          <a className="font-bold underline" href={`mailto:${BUSINESS.email}`} data-track="email_click" data-loc="form_success">
            {BUSINESS.email}
          </a>{" "}
          or call{" "}
          <a className="font-bold underline" href={BUSINESS.phoneHref} data-track="call_click" data-loc="form_success">
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onFocus={onFocus} className="rounded-xl bg-white p-5 text-ink sm:p-7" aria-label="Check my date">
      <h3 className="font-display text-xl uppercase leading-tight">Check my date</h3>
      <p className="mt-2 text-sm text-muted">Four quick fields. Free to ask.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="text-sm font-bold">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={data.name}
            onChange={onChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact" className="text-sm font-bold">
            Email or phone
          </label>
          <input
            id="contact"
            name="contact"
            type="text"
            autoComplete="email"
            required
            value={data.contact}
            onChange={onChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="when" className="text-sm font-bold">
            Date and place
          </label>
          <input
            id="when"
            name="when"
            type="text"
            required
            placeholder="e.g. Sat 14 June, Shoreditch"
            value={data.when}
            onChange={onChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="job" className="text-sm font-bold">
            What's the job?
          </label>
          <textarea
            id="job"
            name="job"
            rows={4}
            required
            placeholder="e.g. Editorial shoot, 4 models, natural beauty with one graphic look"
            value={data.job}
            onChange={onChange}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 flex min-h-14 w-full items-center justify-center rounded-md bg-ink px-6 py-4 text-base font-bold text-white transition hover:bg-black"
      >
        Send my date
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        You can send reference photos when you reply to the email.
      </p>
    </form>
  );
}
