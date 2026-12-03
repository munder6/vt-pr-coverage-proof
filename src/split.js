// Split the tip and the bill between several people.
function splitAmount(total, people) {
  const n = Math.max(1, Math.floor(Number(people) || 1));
  return total / n;
}
