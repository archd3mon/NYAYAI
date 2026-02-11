import React from "react";

function LegalIssue() {
  return (
    <div className="card">
      <h2>Describe your legal issue</h2>

      <textarea
        placeholder="E.g., My landlord is evicting me without notice."
      ></textarea>

      <button className="primary-btn">Ask</button>

      <div className="response">
        <h3>AI Response</h3>
        <p><strong>Category:</strong> Tenant Rights</p>
        <p><strong>Relevant Law:</strong> Rent Control Act</p>

        <p><strong>Your Rights:</strong> 
          Your landlord cannot evict you without proper notice as per rental agreement and local law.
        </p>

        <p><strong>Suggested Actions:</strong></p>
        <ul>
          <li>Review rental agreement</li>
          <li>Contact Rent Control Authority</li>
        </ul>

        <p><strong>Legal Assistance:</strong> Call 1800-XXXX-XXXX</p>

        <p className="disclaimer">
          Disclaimer: This is general guidance. Please consult a lawyer for legal advice.
        </p>
      </div>
    </div>
  );
}

export default LegalIssue;
