import React from "react";

function ActExplanation() {
  return (
    <div className="card">
      <h2>Understand an Act</h2>

      <input
        type="text"
        placeholder="Enter Act name (e.g., Consumer Protection Act)"
      />

      <button className="primary-btn">Explain</button>

      <div className="response">
        <h3>Consumer Protection Act (Simple Explanation)</h3>

        <p>
          This Act protects consumers from unfair trade practices and defective goods or services.
        </p>

        <p><strong>Key Rights:</strong></p>
        <ul>
          <li>Right to Safety</li>
          <li>Right to Information</li>
          <li>Right to Seek Redressal</li>
        </ul>

        <p><strong>Who is Protected:</strong> Any person who buys goods or services.</p>
      </div>
    </div>
  );
}

export default ActExplanation;
