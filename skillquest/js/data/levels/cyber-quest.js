export const LEVELS = {
  _default: [
    {
      level: 1,
      title: "Lookalike Domain",
      prompt: "You receive an urgent password reset email from `support@micros0ft-security-alerts.com`. What should you do?",
      options: [
        "Ignore the link and navigate directly to the official vendor portal",
        "Click the link and enter your current password to verify",
        "Reply to the email asking if it is real"
      ],
      answerIndex: 0,
      hint: "Check the registered domain before the first single slash, not the display name."
    },
    {
      level: 2,
      title: "Least Privilege",
      prompt: "A read-only analytics job only queries `sales_summary`. Which permission matches least privilege?",
      options: [
        "SELECT only on `sales_summary`",
        "Admin role on the entire database cluster",
        "READ/WRITE on all production tables"
      ],
      answerIndex: 0,
      hint: "Grant only the minimum access needed for the task."
    }
  ]
};