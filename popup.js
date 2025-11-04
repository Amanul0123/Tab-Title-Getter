document.getElementById('get-title').addEventListener('click', async () => {
  // Query for the active tab in the current window
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  // Get the title from the tab
  const title = tab.title;
  
  // Display the title
  document.getElementById('title-display').textContent = title;
  document.getElementById('result').style.display = 'block';
});