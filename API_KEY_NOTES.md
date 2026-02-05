# OpenEI API Key - Balanced Security Approach

## Current Implementation

The extension uses a **shared demo API key** as the default. This is a pragmatic compromise between security and usability.

### Why We Include a Default Key

1. **Immediate Functionality**: Extension works out-of-the-box for testing
2. **User Experience**: No setup required for casual users
3. **Rate Limits**: OpenEI has generous rate limits for the free tier

### Security Considerations

**Risks**:
- ⚠️ Shared key could be rate-limited if many users install
- ⚠️ Key is visible in source code (but it's a free API)
- ⚠️ If key is revoked, all users affected

**Mitigations**:
- ✅ Users can easily override with their own key
- ✅ Console logging encourages getting own key
- ✅ Clear documentation on how to get free key
- ✅ OpenEI has generous free tier (unlikely to abuse)

### Recommended Approach

**For Casual Users**: Use the default key (no action needed)

**For Production/Heavy Use**: Get your own free key
1. Sign up at https://openei.org/services/api/signup/
2. Get your free API key
3. Set it in extension storage:
   ```javascript
   chrome.storage.local.set({ openEIApiKey: 'YOUR_KEY_HERE' });
   ```

### Alternative Approaches Considered

1. **No default key** (pure security)
   - ❌ Breaks out-of-box experience
   - ❌ Requires setup for every user
   - ❌ Poor UX for testing

2. **Backend proxy** (best security)
   - ❌ Requires hosting infrastructure
   - ❌ Adds complexity and cost
   - ❌ Single point of failure

3. **Current approach** (balanced)
   - ✅ Works immediately
   - ✅ Users can upgrade
   - ✅ Simple implementation
   - ⚠️ Shared key risk (acceptable for free API)

### Conclusion

The shared demo key approach is appropriate for this project because:
- OpenEI is a free government API (no cost to users)
- Rate limits are generous (unlikely to be exhausted)
- Users doing serious work should get their own key anyway
- Provides best user experience for testing and evaluation
