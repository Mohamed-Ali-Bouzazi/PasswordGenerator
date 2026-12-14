<p align="center">
  <img src="screenshots/cover.jpg" alt="Password Generator" width="100%">
</p>

# Password Generator

Makes strong, random passwords in your browser. Built with plain HTML, CSS and JavaScript, with no build step.

## Features

- Passwords from 8 to 64 characters, 16 by default
- Choose uppercase letters, lowercase letters, numbers and symbols
- Every type you choose appears at least once
- Option to leave out look-alike characters (`0 O o 1 l I |`)
- Numbers and symbols are coloured, so passwords are easier to read and type
- Strength shown as Weak, Fair, Strong or Very strong
- Copy to the clipboard in one click
- Works on phones and desktops

## Screenshots

<p align="center">
  <img src="screenshots/main.jpg" alt="The password generator with its default settings" width="100%">
</p>

<p align="center">
  <img src="screenshots/long-password.jpg" alt="A 40-character password with symbols" width="62%">
  <img src="screenshots/phone.jpg" alt="The password generator on a phone" width="29%">
</p>

## Run it

Download or clone this repository, then open `index.html` in your browser.

## How it stays secure

- Characters are picked with `crypto.getRandomValues()`, the browser's secure random generator.
- Each character in the list is equally likely to be picked.
- Passwords are never sent anywhere or saved.

The strength rating is based on the length and on how many different characters the password can use. It doesn't check whether a password has appeared in a data leak.

## Project files

```
index.html     page layout
styles.css     design
script.js      password, strength and copy
screenshots/   images used in this README
```
