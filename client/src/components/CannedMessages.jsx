import React from 'react';

const CANNED_MESSAGES = [
  {
    category: 'Loan Approval',
    messages: [
      'Thank you for reaching out. Your loan application is currently under review. We will update you within 24-48 hours.',
      'Your loan has been approved! The funds will be disbursed to your account within the next 2-4 hours.',
      'We need some additional information to process your loan application. Please ensure all your details are up to date.',
    ]
  },
  {
    category: 'Payment & Repayment',
    messages: [
      'We acknowledge your payment. Please allow 24 hours for it to reflect in our system.',
      'Thank you for your commitment to repay. We appreciate your communication and look forward to your payment.',
      'Your loan has been successfully cleared. You can apply for a new loan after 7 days.',
    ]
  },
  {
    category: 'Account Issues',
    messages: [
      'We understand your concern. Our technical team is looking into this issue and will resolve it shortly.',
      'Please try logging out and logging back in. If the issue persists, contact us again.',
      'Your account details have been updated successfully.',
    ]
  },
  {
    category: 'General Support',
    messages: [
      'Thank you for contacting Branch customer support. How can we assist you today?',
      'We appreciate your patience. Our team will get back to you within 24 hours.',
      'Is there anything else we can help you with today?',
    ]
  },
];

function CannedMessages({ onSelect }) {
  return (
    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 max-h-96 overflow-y-auto">
      <h4 className="font-semibold text-purple-900 mb-3">Quick Responses</h4>
      <div className="space-y-4">
        {CANNED_MESSAGES.map((category, idx) => (
          <div key={idx}>
            <h5 className="text-sm font-medium text-purple-700 mb-2">{category.category}</h5>
            <div className="space-y-2">
              {category.messages.map((message, msgIdx) => (
                <button
                  key={msgIdx}
                  onClick={() => onSelect(message)}
                  className="w-full text-left p-3 bg-white rounded-lg hover:bg-purple-100 transition text-sm text-gray-700 border border-purple-200"
                >
                  {message}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CannedMessages;


