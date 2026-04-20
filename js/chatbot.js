document.addEventListener('DOMContentLoaded', () => {
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendChatBtn');

  function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotResponse(userMsg) {
    const lower = userMsg.toLowerCase();
    if (lower.includes('right') || lower.includes('fundamental')) {
      return "Fundamental rights include Right to Equality, Freedom of Speech, Right to Life, and Constitutional Remedies.";
    } else if (lower.includes('fir') || lower.includes('police')) {
      return "You can file an FIR at the nearest police station. If denied, approach the Superintendent of Police or magistrate.";
    } else if (lower.includes('divorce')) {
      return "Divorce laws vary by religion. You may file for mutual or contested divorce. Consult a legal aid center for specifics.";
    } else if (lower.includes('track') || lower.includes('case status')) {
      return "Use our Case Tracker page with your reference ID. If you don't have one, contact the court where case is filed.";
    } else {
      return "Thank you for your query. For complex legal matters, we recommend consulting a licensed attorney. I can give general info on rights, FIR, court procedures, or legal aid.";
    }
  }

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    chatInput.value = '';
    setTimeout(() => {
      const reply = getBotResponse(text);
      addMessage(reply, 'bot');
    }, 400);
  }

  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
});