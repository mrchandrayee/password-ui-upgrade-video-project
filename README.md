# Password UI Upgrade — Video Recreation

A runnable vanilla HTML/CSS/JavaScript project recreated from the uploaded 12.43-second video titled **PASSWORD UI UPGRADE — HTML | CSS | JS**.

## UI screens in the video

### Basic Password UI
- White rounded card.
- Password label and input.
- Eye icon to show/hide password.
- Green border and “Min 8 characters” hint.

### Premium Password UI
- Large white rounded card with soft shadow.
- Green outlined password input and floating label.
- Eye visibility toggle.
- Password Strength label with Weak / Medium / Strong state.
- Animated progress bar.
- Five live requirements:
  - 8 Chars
  - A-Z
  - a-z
  - 123
  - @#$

## Readable source fragments transcribed from the video

The code preview visibly shows the following HTML structure:
```html
<div class="card">
  <div class="input-box">
    <input type="password" placeholder=" ">
    <label>Password</label>
    <i class="fa-solid fa-eye"></i>
  </div>
  <div class="strength-box">
    <span id="strengthText"></span>
    <div class="progress"><div id="progressBar"></div></div>
  </div>
  <div class="rules">
    <!-- Validation Rules -->
  </div>
</div>
```

Visible CSS concepts:
```css
.input-box input {
  width: 100%;
  height: 52px;
  border: 2px solid #dbe4f0;
  border-radius: 14px;
  padding: 0 50px 0 18px;
  outline: none;
}

#progressBar {
  background: #ef4444;
  transition: .4s ease;
}

.progress.strong #progressBar {
  width: 100%;
  background: #22c55e;
}
```

The small video code panels are not fully legible line-by-line. Readable structure, class names, IDs and styling concepts are preserved; the rest is reconstructed into a complete working example.

## Functionality
- Show/hide password on both cards.
- Basic password length hint.
- Live premium strength evaluation.
- Five real-time requirement checks.
- Weak, Medium and Strong status.
- Animated strength progress.
- Responsive layout.

## Run
Open `index.html` directly, or use:
```bash
python3 -m http.server 8000
```
Visit http://localhost:8000.

## Limitations
This is a client-side password UI demo. It does not create accounts, store passwords, call an authentication API or validate passwords against a server. Avoid entering real credentials.
