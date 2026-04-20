document.addEventListener('DOMContentLoaded', () => {
  const trackerForm = document.getElementById('trackerForm');
  const resultDiv = document.getElementById('trackerResult');

  if (trackerForm) {
    trackerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const caseId = document.getElementById('caseId').value.trim();
      if (!caseId) {
        resultDiv.innerHTML = '<div class="status-pending" style="padding:0.75rem">Please enter a Case ID.</div>';
        return;
      }
      // Simulate tracking
      if (caseId === 'LEGAL/2025/00123' || caseId === 'CASE100') {
        resultDiv.innerHTML = `
          <div class="status-success">
            <strong>Status:</strong> Under Review (Stage 2/5)<br>
            <strong>Last Updated:</strong> ${new Date().toLocaleDateString()}<br>
            <strong>Next Hearing:</strong> Scheduled for 15 May 2025
          </div>
        `;
      } else {
        resultDiv.innerHTML = `
          <div class="status-pending" style="padding:0.75rem">
            <strong>No record found</strong> for ID: ${caseId}. Please verify or contact support.
          </div>
        `;
      }
    });
  }
});