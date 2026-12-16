import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed.",
    });
  }

  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    console.log("Contact Form Submission:", req.body);

    return res.status(200).json({
      message: "Your message has been submitted successfully!",
    });
  } catch {
    return res.status(500).json({
      message: "Something went wrong.",
    });
  }
}
