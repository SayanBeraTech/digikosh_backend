import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);


export const uploadFile = async (req, res) => {
  try {
    const { fileName, fileData, folderPath } = req.body;

    const { data, error } = await supabase.storage
      .from("drive-clone")
      .upload(`${folderPath}/${fileName}`, Buffer.from(fileData, "base64"), {
        contentType: "application/octet-stream",
      });

    if (error) return res.status(400).json({ error: error.message });

    res.json({ success: true, path: data.path });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
