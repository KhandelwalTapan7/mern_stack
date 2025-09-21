import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowed = [
    "text/csv",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ];
  const okExt = [".csv", ".xls", ".xlsx"];
  const name = file.originalname.toLowerCase();
  const extOK = okExt.some(ext => name.endsWith(ext));
  if (allowed.includes(file.mimetype) || extOK) cb(null, true);
  else cb(new Error("Only csv, xls, xlsx allowed"));
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});
