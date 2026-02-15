const path = require("path");

const uploadedFile = "D:\\WebServer\\..\\uploads\\images\\./profile-pic.png";

const cleanPath = path.normalize(uploadedFile);

const fileName = path.basename(cleanPath);

const fileExtName = path.extname(cleanPath);

if (fileExt === ".png" || fileExt === ".jpg") {
  console.log("Image file detected");
} else {
  console.log("Unknown file type");
}

const newPath = path.join(__dirname, "static", fileName);
console.log("New File Path:", newPath);
