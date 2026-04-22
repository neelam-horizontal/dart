## Downloading Additional Google Material Symbols

This project is using a truncated set of the Google Material Symbol icon library. If additional icons are needed, follow this document.

Requested icon additions should be referring to this set of Google Material Symbols: https://fonts.google.com/icons?icon.set=Material+Symbols

Once a new icon has been identified and verified to come from the above icon set, confirm the formatting of the name with the `versions.json` file in this directory, which is a complete list of all available icons. Add the new icon name to `icons.json`, then run the `get-icon` script and pass the name of the new icon. For example:

`pnpm get-icon call_missed_outgoing`

If you did not add the icon name to `icons.json`, the script will throw an error and will not attempt to download the icon.

The above example will run the `get-icon` script which will attempt to download all variants of the `call_missed_outgoing` icon the name of which we identified as a valid icon name from the `versions.json` file before calling `get-icon`. Since `call_missed_outgoing` is a vaild icon from the above link which is reflected in the `versions.json` file, a filled and unfilled version of each variant (outlined, rounded, sharp) will be downloaded to their respective directory. If the icon name was invalid, an error message will be displayed in the console where the command to execute the script was run.

Here is an example of an error message when the `get-icon` script is passed an icon name which does not exist in the linked set or `versions.json`:

`404 Error: high_key is not a valid icon. Please refer to public/assets/google-material-symbols/versions.json for valid icon names.`