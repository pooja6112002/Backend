// const sm=require ('./index.js');
// let c=sm.sum(12,3);
// console.log(c);
// let d=sm.multiply(12,3);
// console.log(d);

const fs = require("fs");

fs.writeFile("demo.txt", "Hello this  is Node.js file", (err) => {
    if (err) throw err;
    console.log("File created successfully");

   fs.readFile("demo.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log("File content:", data);

        const fs = require("fs");

fs.appendFile("demo.txt", "\nThis is new line", (err) => {
    if (err) throw err;
    console.log("Data appended");

    const fs = require("fs");

fs.rename("demo.txt", "newdemo.txt", (err) => {
    if (err) throw err;
    console.log("File renamed");
});
});
    });
});


