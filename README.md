<p align="center">
  <img src="docs/readme-icon.png" width="160" height="160" alt="Fuse icon">
</p>

<h1 align="center">Fuse</h1>

<p align="center">
  <b>Every .env file in one encrypted place.</b><br>
  Copy env files into new projects, compare development with production, bring back old values.<br>
  For macOS, Windows and Linux, plus the <code>fuse</code> command line. No account, no cloud.
</p>

<p align="center">
  <a href="https://github.com/OneAboveAll1964/fuse-env-manager/releases/latest"><img src="https://img.shields.io/github/v/release/OneAboveAll1964/fuse-env-manager?style=flat&color=17b5a8&label=release" alt="Latest release"></a>
  <a href="https://github.com/OneAboveAll1964/fuse-env-manager/releases"><img src="https://img.shields.io/github/downloads/OneAboveAll1964/fuse-env-manager/total?style=flat&color=17b5a8&label=downloads" alt="Downloads"></a>
  <img src="https://img.shields.io/badge/macOS%20%7C%20Windows%20%7C%20Linux-01203f?style=flat" alt="macOS, Windows and Linux">
  <img src="https://img.shields.io/badge/Electron-React-47848f?style=flat&logo=electron&logoColor=white" alt="Electron and React">
  <img src="https://img.shields.io/badge/vault-AES--256--GCM-2ea44f?style=flat" alt="Vault encrypted with AES-256-GCM">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT%20%2B%20attribution-blue?style=flat" alt="MIT License with attribution"></a>
</p>

<p align="center">
  <a href="https://github.com/OneAboveAll1964/fuse-env-manager/releases/latest"><b>Download Fuse</b></a>
  &nbsp;·&nbsp;
  <a href="#features">Features</a>
  &nbsp;·&nbsp;
  <a href="#install">Install</a>
  &nbsp;·&nbsp;
  <a href="#the-fuse-command-line">Command line</a>
  &nbsp;·&nbsp;
  <a href="#build-from-source">Build</a>
</p>

<p align="center">
  <img src="docs/screenshots/vault.png" width="840" alt="Fuse's vault: the tree of projects and environments beside a production .env file with its secrets masked">
</p>

## Why Fuse

Every `.env` you have ever written, in one place on your machine, encrypted. Copy one into a new project without hunting through old folders, compare development against production, and put back a value you changed last week.

Nothing leaves your machine. There is no account, no server and no cloud. One encrypted file holds the lot, and only your master password opens it.

## Features

### One vault for every env file

- **Workspaces** keep one company's work away from another's. Inside a workspace you have projects, inside projects you have folders for each environment, and inside those the env files themselves.
- **Vault** works like a file manager: double click a folder to open it and you see only what's inside, with breadcrumbs and back, forward and up buttons to move around. Double click a file and you get its variables. The divider between the tree and the panel is draggable and remembers where you put it.
- **Projects** shows what's in the current workspace, and double clicking one opens it in the vault.
- **Search** looks through keys, notes and values, though never the value of anything marked as a secret.
- **History** is every change you have made, with the previous value kept. Restoring a deleted folder brings back everything that was in it.
- **Import & export** moves part or all of the vault as a single zip, encrypted with its own password if it holds secrets.

### Reads and writes every format

`.env`, JSON, YAML, TOML, shell exports, Java properties, xcconfig, INI, CSV, Docker env-files, Kubernetes ConfigMaps and Secrets, GitHub Actions blocks, Netlify commands and Dart defines.

The format is detected when you import and taken from the file's own setting when you export, and either can be overridden. Quoted values with spaces, inline comments, multiline values and commented-out lines all survive the round trip.

### Locks itself

- **Automatic locking** after a period of inactivity, and optionally when the computer sleeps, when the window is minimised, or the moment Fuse loses focus.
- **Secrets stay hidden** if you like: masked in lists, kept out of quick exports, and wiped from the clipboard after a time you choose.
- **A device PIN**, or Touch ID on a Mac, instead of the master password, if you ask Fuse to remember this device.

### The `fuse` command line

Most of the time you're not in the app, you're in a project folder. That's what `fuse` is for.

```bash
cd ~/code/my-new-service
fuse pull                  # pick a file from the vault and write it here
fuse push .env             # send this folder's file back
fuse link                  # tie this folder to that file, so pull stops asking
fuse use production        # swap what the current file contains
fuse link --add ...        # map several environments to their own files
fuse switch prod           # and move the focus between them
fuse run -- npm start      # run with the variables injected, nothing on disk
fuse diff dev prod         # what is different between two environments
```

Install it from the app's **Command line** page, which writes a small launcher into `/usr/local/bin` on macOS or `%LOCALAPPDATA%\Fuse\bin` on Windows. It runs on the copy of Node inside the app, so nothing else has to be installed. On a machine without the app, install [the npm package](https://github.com/OneAboveAll1964/fuse-env-manager-cli) and run `fuse init` to create a vault there.

While the app is open the command talks to it over a loopback socket and uses the session that's already unlocked. With the app closed it opens the encrypted file itself, asks for the master password once and caches it for fifteen minutes. Everything the command can do is listed on that page, each with worked examples.

## Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/projects.png" alt="Projects: the workspace's projects with their folders, files and variables"></td>
    <td><img src="docs/screenshots/history.png" alt="History: one variable's value before and after a change, with a button to restore it"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/palette.png" alt="The command palette over the settings page"></td>
    <td><img src="docs/screenshots/transfer.png" alt="Import and export: choosing what goes into the zip and whether to encrypt it"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/settings.png" alt="Security settings: master password, this device and automatic locking"></td>
    <td><img src="docs/screenshots/lock-screen.png" alt="The lock screen asking for the master password"></td>
  </tr>
</table>

## Install

1. Download Fuse for your system from the [latest release](https://github.com/OneAboveAll1964/fuse-env-manager/releases/latest):

   | System | File |
   | --- | --- |
   | macOS, Apple silicon and Intel | `Fuse-Mac-…-Installer.dmg` |
   | Windows | `Fuse-Windows-x64-…-Setup.exe`, or `arm64` for Arm PCs |
   | Linux | `Fuse-Linux-x86_64-….AppImage`, or `arm64` |

2. **macOS:** open the DMG and drag **Fuse** to **Applications**. Fuse isn't notarized by Apple, so the first time macOS says it can't check it. Open **System Settings › Privacy & Security**, scroll down and click **Open Anyway**.
3. **Windows:** run the installer. It isn't code signed, so SmartScreen may warn about an unrecognized app: choose **More info**, then **Run anyway**.
4. **Linux:** make the AppImage executable with `chmod +x` and run it.

Each release lists the files' SHA-256 checksums in `SHA256SUMS.txt`.

## First run

1. Open Fuse and choose a master password. There is no way to recover it, so put it somewhere safe.
2. Leave **Start with sample data** on if you would like two example workspaces to look at first. Delete them whenever you like.
3. Make a project. Fuse creates development, staging and production folders with an empty `.env` in each.
4. Paste an existing file in with **Import**, or bring one in from a project folder with `fuse push .env`.

## Settings

| Setting | What it does |
| --- | --- |
| Automatic locking | After a period of inactivity, and optionally when the computer sleeps, when the window is minimised, or the moment Fuse loses focus. The strictest option locks as soon as you click another app |
| Secrets | Whether they're masked in lists, whether they go into quick exports, and how long a copied value stays on the clipboard before Fuse wipes it |
| History | How long entries are kept and how many. Turning it off means nothing can be restored |
| Editor | The format new files start as, whether values are quoted when written, and whether variables sort alphabetically or keep the order you added them in. Settings that change how something looks show you a live preview |

## Privacy and security

- **One encrypted file.** The whole vault is a single file encrypted with AES-256-GCM. The key that encrypts it is itself encrypted with a key stretched from your master password through scrypt, so the password is never written to disk and changing it doesn't re-encrypt everything.
- **Remembering a device.** If you ask Fuse to remember the device, that key is wrapped a second time with a short PIN you choose and handed to the system keychain, which is Keychain on macOS and DPAPI on Windows. Both are then needed to open the vault here: access to your account, and the PIN. Someone who walks up to an unlocked laptop can't simply press a button and read your secrets.
- **Five wrong PINs** and Fuse forgets the device altogether, so the master password is required again. On a Mac with Touch ID you can let it stand in for typing the PIN, which keeps the PIN in the keychain and releases it only after Touch ID approves.
- **The command line never uses the device key.** With the app closed it asks for the master password itself.

## Where things live

| Platform | Vault folder |
| --- | --- |
| macOS | `~/Library/Application Support/Fuse` |
| Windows | `%APPDATA%\Fuse` |
| Linux | `~/.config/Fuse` |

`FUSE_HOME` points both the app and the command somewhere else.

`vault.fuse` is the encrypted vault and `vault.fuse.bak` is the version before the last write. `device.key` only exists if you asked to be remembered, with `device.biometric` alongside it if you allowed Touch ID and `device.attempts` counting wrong PINs. `bridge.json` holds the loopback port and token while the app is open, and `session.json` is the command line's cached session. All of them are written so that only your account can read them.

## Good to know

- **You've forgotten the master password.** There is nothing anyone can do. That is the point of it. Restore from a zip export if you have one.
- **You've forgotten the device PIN.** Get it wrong five times, or press **Forget this device** in Settings, and Fuse falls back to the master password.
- **The `fuse` command isn't found.** Install it from the Command line page, then open a new terminal. On Windows the folder it goes into may need adding to your PATH; the page tells you if it does.
- **The command asks for a password while the app is open.** The bridge is off, or the app is locked. Both are shown by `fuse status`.
- **A pull says the file already exists.** It shows you the difference first and asks whether to overwrite, merge or keep a backup. Pass `--yes` in a script to take the overwrite.
- **Something is missing after an import.** Imports never delete. Choose **Replace** rather than **Merge** if you meant the archive to win.

## Build from source

You need Node.js and Yarn.

```bash
git clone https://github.com/OneAboveAll1964/fuse-env-manager.git
cd fuse-env-manager
yarn install
yarn dev
```

To produce a real app:

```bash
yarn icons        # rebuild build/icon.{png,icns,ico} from build/logo-source.png
yarn build:mac    # dmg and zip
yarn build:win    # installer, portable and zip
yarn build:linux  # AppImage
```

`yarn build` bundles the command line tool into the app as well, so the Install button has something to install.

## Author

Fuse is made by **[OneAboveAll1964](https://github.com/OneAboveAll1964)**.

## License

Fuse is released under the MIT License with an attribution clause. See [LICENSE](LICENSE). You're free to use, change and redistribute Fuse, including in your own products, as long as you credit the original author somewhere a user or reader can find it.
