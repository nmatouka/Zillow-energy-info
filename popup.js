document.addEventListener('DOMContentLoaded', async function() {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const loginMessage = document.getElementById('loginMessage');
  const registerMessage = document.getElementById('registerMessage');
  const wattTimeStatus = document.getElementById('wattTimeStatus');
  const wattTimeForm = document.getElementById('wattTimeForm');
  
  // Tab switching
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update tab buttons
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update tab content
      const tabName = tab.dataset.tab;
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(`${tabName}Tab`).classList.add('active');
    });
  });
  
  // Check WattTime configuration status
  chrome.runtime.sendMessage({ action: 'checkWattTimeStatus' }, (response) => {
    if (chrome.runtime.lastError) {
      console.error('Runtime error:', chrome.runtime.lastError);
      return;
    }

    if (!response) {
      console.error('No response received from background script');
      return;
    }

    if (response.configured) {
      wattTimeStatus.className = 'status active';
      wattTimeStatus.textContent = `✓ WattTime configured (${response.username})`;
      wattTimeForm.style.display = 'none';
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
  
  // Handle login
  loginBtn.addEventListener('click', async function() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    
    if (!username || !password) {
      loginMessage.innerHTML = '<div class="error-message">Please enter both username and password</div>';
      return;
    }
    
    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';
    loginMessage.innerHTML = '';
    
    // Test login by attempting to authenticate
    chrome.runtime.sendMessage({
      action: 'testWattTimeLogin',
      username,
      password
    }, (response) => {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Login';

      if (chrome.runtime.lastError) {
        console.error('Runtime error:', chrome.runtime.lastError);
        loginMessage.innerHTML = '<div class="error-message">Connection error. Please try again.</div>';
        return;
      }

      if (!response) {
        console.error('No response received from background script');
        loginMessage.innerHTML = '<div class="error-message">No response from extension. Please try again.</div>';
        return;
      }

      if (response.success) {
        loginMessage.innerHTML = '<div class="success-message">✓ Login successful! Credentials saved.</div>';
        wattTimeStatus.className = 'status active';
        wattTimeStatus.textContent = `✓ WattTime configured (${username})`;

        // Hide form after successful login
        setTimeout(() => {
          wattTimeForm.style.display = 'none';
        }, 2000);
      } else {
        loginMessage.innerHTML = `<div class="error-message">Login failed: ${response.error}</div>`;
      }
    });
  });
  
  // Handle registration
  registerBtn.addEventListener('click', async function() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const email = document.getElementById('email').value.trim();
    const org = document.getElementById('org').value.trim() || 'Personal';
    
    if (!username || !password || !email) {
      registerMessage.innerHTML = '<div class="error-message">Please fill in all required fields</div>';
      return;
    }
    
    // Basic email validation
    if (!email.includes('@')) {
      registerMessage.innerHTML = '<div class="error-message">Please enter a valid email address</div>';
      return;
    }
    
    registerBtn.disabled = true;
    registerBtn.textContent = 'Registering...';
    registerMessage.innerHTML = '';
    
    chrome.runtime.sendMessage({
      action: 'registerWattTime',
      username,
      password,
      email,
      org
    }, (response) => {
      registerBtn.disabled = false;
      registerBtn.textContent = 'Register WattTime Account';

      if (chrome.runtime.lastError) {
        console.error('Runtime error:', chrome.runtime.lastError);
        registerMessage.innerHTML = '<div class="error-message">Connection error. Please try again.</div>';
        return;
      }

      if (!response) {
        console.error('No response received from background script');
        registerMessage.innerHTML = '<div class="error-message">No response from extension. Please try again.</div>';
        return;
      }

      if (response.success) {
        registerMessage.innerHTML = '<div class="success-message">✓ WattTime account created successfully! Credentials saved.</div>';
        wattTimeStatus.className = 'status active';
        wattTimeStatus.textContent = `✓ WattTime configured (${username})`;

        // Hide form after successful registration
        setTimeout(() => {
          wattTimeForm.style.display = 'none';
        }, 2000);
      } else {
        registerMessage.innerHTML = `<div class="error-message">Registration failed: ${response.error}. If you already have an account, use the Login tab.</div>`;
      }
    });
  });
});