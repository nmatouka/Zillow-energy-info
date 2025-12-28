document.addEventListener('DOMContentLoaded', async function() {
  const registerBtn = document.getElementById('registerBtn');
  const messageDiv = document.getElementById('message');
  const wattTimeStatus = document.getElementById('wattTimeStatus');
  const registrationForm = document.getElementById('registrationForm');
  
  // Check WattTime configuration status
  chrome.runtime.sendMessage({ action: 'checkWattTimeStatus' }, (response) => {
    if (response.configured) {
      wattTimeStatus.className = 'status active';
      wattTimeStatus.textContent = `✓ WattTime configured (${response.username})`;
      registrationForm.style.display = 'none';
    }
  });
  
  // Check if user is on a Zillow page
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    const currentTab = tabs[0];
    const statusDiv = document.getElementById('extensionStatus');
    
    if (currentTab && currentTab.url && currentTab.url.includes('zillow.com')) {
      if (currentTab.url.includes('/homedetails/')) {
        statusDiv.textContent = '✓ Viewing property - Energy data should be visible';
        statusDiv.classList.add('active');
      } else {
        statusDiv.textContent = 'Navigate to a property to see energy info';
        statusDiv.classList.remove('active');
      }
    } else {
      statusDiv.textContent = 'Not on Zillow.com';
      statusDiv.classList.remove('active');
    }
  });
  
  // Handle registration
  registerBtn.addEventListener('click', async function() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const email = document.getElementById('email').value.trim();
    const org = document.getElementById('org').value.trim() || 'Personal';
    
    if (!username || !password || !email) {
      messageDiv.innerHTML = '<div class="error-message">Please fill in all required fields</div>';
      return;
    }
    
    // Basic email validation
    if (!email.includes('@')) {
      messageDiv.innerHTML = '<div class="error-message">Please enter a valid email address</div>';
      return;
    }
    
    registerBtn.disabled = true;
    registerBtn.textContent = 'Registering...';
    messageDiv.innerHTML = '';
    
    chrome.runtime.sendMessage({
      action: 'registerWattTime',
      username,
      password,
      email,
      org
    }, (response) => {
      registerBtn.disabled = false;
      registerBtn.textContent = 'Register WattTime Account';
      
      if (response.success) {
        messageDiv.innerHTML = '<div class="success-message">✓ WattTime account created successfully! Credentials saved.</div>';
        wattTimeStatus.className = 'status active';
        wattTimeStatus.textContent = `✓ WattTime configured (${username})`;
        
        // Hide form after successful registration
        setTimeout(() => {
          registrationForm.style.display = 'none';
        }, 2000);
      } else {
        messageDiv.innerHTML = `<div class="error-message">Registration failed: ${response.error}</div>`;
      }
    });
  });
});