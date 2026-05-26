const input = document.getElementById("textInput");
const btn = document.getElementById("checkBtn");
const result = document.getElementById("result");

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

btn.addEventListener("click", () => {
  const text = input.value.trim();

  if (!text) {
    result.textContent = "Please enter text.";
    result.style.color = "#faff00";
    return;
  }

  if (isPalindrome(text)) {
    result.textContent = `"${text}" is a palindrome!`;
    result.style.color = "#2fffd8";
  } else {
    result.textContent = `"${text}" is NOT a palindrome.`;
    result.style.color = "#c43bff";
  }
});
