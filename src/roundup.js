// Round a tip up to the next whole amount when the box is ticked.
function roundTip(tip, up) {
  return up ? Math.ceil(tip) : tip;
}
