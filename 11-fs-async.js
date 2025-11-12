import { read, readFile, writeFile } from "fs";

readFile("./content/first.txt", "utf8", (err, result) => {
  if (err) {
    console.log(err);
    return null;
  }
  const first = result;
  readFile("./content/second.txt", "utf8", (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    const second = result;
    writeFile(
      "./content/result-async.txt",
      "Here is the async result",
      (err, result) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log(result);
      },
    );
  });
});
