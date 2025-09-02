#!/usr/bin/env node

// const fs = require("fs");
// const util = require("util");
// const chalk = require("chalk");
import fs from "fs";
import util from "util";
import chalk from "chalk";
import path from "path";

// 2) solution 2 > method second
const lstat = util.promisify(fs.lstat);

// 2) solution 2 > method third
// const { lstat } = fs.promises;

const targetDir = process.argv[2] || process.cwd();

fs.readdir(targetDir, async (error, filenames) => {
  if (error) {
    throw new Error(error);
  }

  // bad solution
  /**
   * 
  for (let filename of filenames) {
    fs.lstat(filename, (err, states) => {
      if (err) {
        throw new Error(err);
      }
      
      console.log(filename, states.isFile());
    });
  }
  */

  // 1) callback based solution
  /**
 * 
const allStats = Array(filenames.length).fill(null);
for (let filename of filenames) {
  const index = filenames.indexOf(filename);
  
    fs.lstat(filename, (err, stats) => {
      if (err) {
        throw new Error(err);
      }

      allStats[index] = stats;

      const ready = allStats.every((stats) => {
        return stats;
      });

      if (ready) {
        allStats.forEach((stats, index) => {
          console.log(filenames[index], stats.isFile())
        })
      }
    });
  }*/

  // 2) callback-based async function solution
  /**
  for (let filename of filenames) {
    try {
      const stats = await lstat(filename);

      console.log(filename, stats.isFile());
    } catch (err) {
      console.log(err);
    }
  }
     */

  // 3) promise.all based solution
  const statPromises = filenames.map((filename) => {
    return lstat(path.join(targetDir, filename));
  });

  const allStats = await Promise.all(statPromises);
  for (let stats of allStats) {
    const index = allStats.indexOf(stats);

    if (stats.isFile()) {
      console.log(filenames[index]);
    } else {
      console.log(chalk.green(filenames[index]));
    }
  }
});

// 2) solution 2 > method 1
// const lstat = (filename) => {
//   return new Promise((resolve, reject) => {
//     fs.lstat(filename, (err, stats) => {
//       if (err) {
//         reject(err);
//       }

//       resolve(stats);
//     });
//   });
// };
