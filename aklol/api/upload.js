import { promises as fs } from "fs";
import path from "path";
import formidable from "formidable";

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  if (req.method === "POST") {
    const form = new formidable.IncomingForm();
    form.uploadDir = path.join(process.cwd(), "/uploads");
    form.keepExtensions = true;

    await fs.mkdir(form.uploadDir, { recursive: true });

    form.parse(req, async (err, fields, files) => {
      if (err) {
        return res.status(500).json({ success: false });
      }

      const file = files.file;
      const fileName = path.basename(file.filepath);
      const filePath = `/uploads/${fileName}`;
      const destPath = path.join(process.cwd(), filePath);

      await fs.rename(file.filepath, destPath);

      const url = `${req.headers.origin}${filePath}`;
      res.status(200).json({ success: true, url });
    });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
