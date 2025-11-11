import React from 'react';
import { CreditCard, Download, Calendar, DollarSign } from 'lucide-react';
import { mockPayments } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const PaymentsPage: React.FC = () => {
  const { user } = useAuth();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const totalPaid = mockPayments
    .filter(payment => payment.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Payment History</h1>
        <p className="text-gray-600">View your subscription payments and billing history</p>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Paid</p>
              <p className="text-2xl font-bold text-gray-900">${totalPaid.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CreditCard className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Current Plan</p>
              <p className="text-2xl font-bold text-gray-900 capitalize">{user?.plan}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Next Payment</p>
              <p className="text-2xl font-bold text-gray-900">Jan 1</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Subscription */}
      <div className="bg-white rounded-lg shadow-sm mb-8">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Current Subscription</h3>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 capitalize">{user?.plan} Plan</h4>
              <p className="text-gray-600">
                {user?.plan === 'free' 
                  ? 'Free access with limited features' 
                  : `$19.99/month • Auto-renews on January 1, 2024`
                }
              </p>
            </div>
            <div className="flex items-center space-x-3">
              {user?.plan !== 'free' && (
                <button className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors">
                  Cancel Subscription
                </button>
              )}
              <a
                href="/plans"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                {user?.plan === 'free' ? 'Upgrade Plan' : 'Change Plan'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Payment History</h3>
        </div>

        <div className="overflow-hidden">
          {mockPayments.map((payment) => (
            <div key={payment.id} className="p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <CreditCard className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{payment.plan}</h4>
                    <p className="text-gray-600">{formatDate(payment.date)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">
                      ${payment.amount.toFixed(2)}
                    </p>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      payment.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : payment.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {payment.status}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {payment.invoiceUrl && (
                      <button className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all">
                        <Download className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {mockPayments.length === 0 && (
          <div className="p-12 text-center">
            <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No payment history</h3>
            <p className="text-gray-500 mb-6">
              Your payment history will appear here once you subscribe to a plan.
            </p>
            <a
              href="/plans"
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Choose a Plan
            </a>
          </div>
        )}
      </div>

      {/* Billing Information */}
      <div className="mt-8 bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Billing Information</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Payment Method</h4>
              <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
                <CreditCard className="h-8 w-8 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">•••• •••• •••• 4242</p>
                  <p className="text-sm text-gray-500">Expires 12/25</p>
                </div>
              </div>
              <button className="mt-3 text-purple-600 hover:text-purple-700 text-sm font-medium">
                Update payment method
              </button>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-2">Billing Address</h4>
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="text-gray-900">123 Main Street</p>
                <p className="text-gray-900">San Francisco, CA 94105</p>
                <p className="text-gray-900">United States</p>
              </div>
              <button className="mt-3 text-purple-600 hover:text-purple-700 text-sm font-medium">
                Update billing address
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentsPage;