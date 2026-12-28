import { IT_SUPPORT_CONTACT } from "../config";
import { Dialog } from "./ui/Dialog";

export function HelpDialog({ canUpload, onClose }: { canUpload: boolean; onClose: () => void }) {
  const topics = [
    {
      title: "Filter the page",
      text: "Use the filters at the top, or select a bar, a column or a name in any chart. Every number updates. Select it again to undo.",
    },
    {
      title: "See who is behind a number",
      text: "Select any figure, such as Total employees or Active, to open the list or the breakdown.",
    },
    ...(canUpload
      ? [
          {
            title: "Upload new data",
            text: "Select Upload data, download the template, fill it in and upload it. If any row has a problem, nothing is saved and you will see which rows to fix.",
          },
        ]
      : []),
    { title: "Get help", text: `If something does not work, contact ${IT_SUPPORT_CONTACT}.` },
  ];

  return (
    <Dialog
      title="How to use this dashboard"
      onClose={onClose}
      footer={
        <button type="button" className="btn btn-primary" onClick={onClose}>
          Got it
        </button>
      }
    >
      <dl className="space-y-5">
        {topics.map((t) => (
          <div key={t.title}>
            <dt className="text-lg font-semibold">{t.title}</dt>
            <dd className="mt-0.5 text-muted">{t.text}</dd>
          </div>
        ))}
      </dl>
    </Dialog>
  );
}
