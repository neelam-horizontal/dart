import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { sync } from 'rimraf';

async function generateDesignTokenFile(
  owner: string,
  repo: string,
  scriptPath: string,
  outputDirectory: string
) {
  const tempDirectory = path.join(__dirname, 'temp/scj_design-tokens');

  try {
    // Clone the GitHub repository to a temporary directory
    if (fs.existsSync(tempDirectory)) {
      // If the directory exists, empty it
      emptyDirectory(tempDirectory);
    } else {
      fs.mkdirSync(tempDirectory, { recursive: true });
    }

    const repoUrl = `git@github.com:${owner}/${repo}.git`;
    const cloneCommand = `git clone "${repoUrl}" "${tempDirectory}"`;

    await execPromise(cloneCommand, tempDirectory);

    // Change the working directory to the cloned repository
    process.chdir(tempDirectory);

    // Execute the specified script
    const scriptFilePath = path.join(tempDirectory, scriptPath);
    const outputFilePath = path.join(tempDirectory, 'theme-config.js');
    const outputDirectoryPath = path.join(outputDirectory, 'tokens.theme.js');
    const installCommand = `npm i`;
    const scriptCommand = `node "${scriptFilePath}"`;

    await execPromise(installCommand, tempDirectory);
    await execPromise(scriptCommand, tempDirectory);

    // Move the generated file to the output directory
    fs.renameSync(outputFilePath, outputDirectoryPath);

    // Clean up the temporary repository
    process.chdir(__dirname); // Move back to the original directory
    sync(tempDirectory); // Delete the temporary directory

    console.log(
      '\x1b[32;1mDesign Tokens successfully generated and temp directory cleaned up.\x1b[0m'
    );
  } catch (err) {
    console.error(err);
  }
}

function emptyDirectory(directoryPath: string) {
  const files = fs.readdirSync(directoryPath);

  for (const file of files) {
    const filePath = path.join(directoryPath, file);

    if (fs.statSync(filePath).isDirectory()) {
      // If it's a directory, recursively empty it
      emptyDirectory(filePath);
      fs.rmdirSync(filePath);
    } else {
      // If it's a file, delete it
      fs.unlinkSync(filePath);
    }
  }
}

function execPromise(command: string, cwd: string) {
  return new Promise<void>((resolve, reject) => {
    exec(command, { cwd }, (error: Error) => {
      if (error) {
        sync(targetDirectory);
        reject(`Command execution failed: ${error}`);
      } else {
        resolve();
      }
    });
  });
}

const owner = 'horizontalintegration';
const repo = 'scj_design-tokens';
const scriptPath = 'generate-tailwind-config.js';
const targetDirectory = path.join(__dirname, 'temp/scj_design-tokens');
const outputDirectory = path.join(__dirname, '../../../src/scjdart/src/theme');

generateDesignTokenFile(owner, repo, scriptPath, outputDirectory);
