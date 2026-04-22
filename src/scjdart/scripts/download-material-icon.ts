import fs from 'fs';
import https from 'https';
import path from 'path';

// Read command-line arguments
const args = process.argv.slice(2);
// Check if the required arguments are provided
if (args.length < 1) {
  console.error('Usage: node downloadIcons.js <iconSet>');
  process.exit(1);
}

// Destructure named arguments
const [icon] = args;

// Read the file containing the array of strings
const iconListPath = path.join(__dirname, '../public/assets/google-material-symbols/icons.json');
const iconList = JSON.parse(fs.readFileSync(iconListPath, 'utf-8'));

// Check if the provided icon is in the list
if (!iconList.includes(icon)) {
  console.error(
    `\nError: \x1b[1;31m${icon}\x1b[0m is not a valid icon. Please add this icon name to \x1b[3mpublic/assets/google-material-symbols\x1b[0m if you wish to continue.\n`
  );
  process.exit(1);
}

function downloadSVG(icon: string) {
  // Determine the style based on the iconSet
  const styles = ['outlined', 'rounded', 'sharp'];
  const variants = ['default', 'fill1'];

  // Define the base path outside of the script directory
  const basePath = path.join(__dirname, '../public/assets/google-material-symbols');

  styles.forEach((style) => {
    variants.forEach((variant) => {
      const url = `https://fonts.gstatic.com/s/i/short-term/release/materialsymbols${style}/${icon}/${variant}/24px.svg`;

      // Determine the filename based on the icon and variant
      const filename = variant === 'default' ? `${icon}.svg` : `${icon}-fill.svg`;

      // Create the subdirectory if it doesn't exist
      const iconDirectory = path.join(basePath, style);
      if (!fs.existsSync(iconDirectory)) {
        fs.mkdirSync(iconDirectory);
      }

      // Make a GET request to the specified URL
      https.get(url, function (response) {
        // Check if the response is a 404 (Not Found)
        if (response.statusCode === 404) {
          console.error(
            `\nError: \x1b[1;31m${icon}\x1b[0m is not a valid icon. Please refer to \x1b[3mpublic/assets/google-material-symbols/versions.json\x1b[0m for valid icon names.\n`
          );
          process.exit(1);
        } else {
          // Create a write stream to save the file
          const filePath = path.join(iconDirectory, filename);
          const fileStream = fs.createWriteStream(filePath);
          // Pipe the response to the file stream
          response.pipe(fileStream);

          // When the download is complete, close the file stream
          response.on('end', function () {
            fileStream.close();
            console.log(`Downloaded ${filename} to ${iconDirectory}`);
          });
        }
      });
    });
  });
}

// Call the function with named arguments
downloadSVG(icon);
