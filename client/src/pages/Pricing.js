import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Pricing({ user, setUser }) {
  const [tiers, setTiers] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchTiers();
  }, []);

  const fetchTiers = async () => {
    try {
      const response = await axios.get('/api/payments/tiers');
      setTiers(response.data.tiers);
    } catch (error) {
      console.error('Error fetching tiers:', error);
    }
  };

  const handleUpgrade = async (tier) => {
    if (!token) {
      navigate('/auth');
      return;
    }

    setLoading(true);
    try {
      // Create PayPal order
      const orderResponse = await axios.post('/api/payments/create-order',
        { tier: tier.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // In production, this would redirect to PayPal
      // For now, simulate payment completion
      const captureResponse = await axios.post('/api/payments/capture-order',
        { order_id: orderResponse.data.order_id, tier: tier.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update user in localStorage
      const updatedUser = { ...user, subscription_tier: tier.id };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      alert(`Successfully upgraded to ${tier.name}!`);
      navigate('/dashboard');
    } catch (error) {
      alert('Payment failed: ' + error.response?.data?.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-2">Simple, Transparent Pricing</h2>
        <p className="text-gray-400">Choose the plan that fits your needs</p>
      </div>

      <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto">
        {tiers.map(tier => (
          <div
            key={tier.id}
            className={`rounded-lg border p-8 transition ${tier.id === 'pro' ? 'border-blue-500 bg-gray-800 shadow-lg shadow-blue-500/20' : 'border-gray-700 bg-gray-900'}`}
          >
            <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{tier.description}</p>

            <div className="mb-6">
              <span className="text-4xl font-bold">${tier.price}</span>
              {tier.price > 0 && <span className="text-gray-400">/month</span>}
            </div>

            <div className="mb-6 space-y-3">
              <div className="flex items-center gap-2">
                <Check size={20} className="text-green-400" />
                <span>{tier.videos} video{tier.videos !== 1 ? 's' : ''} per month</span>
              </div>
              {tier.id !== 'free' && (
                <>
                  <div className="flex items-center gap-2">
                    <Check size={20} className="text-green-400" />
                    <span>Priority support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={20} className="text-green-400" />
                    <span>Detailed analytics</span>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => handleUpgrade(tier)}
              disabled={loading || (user && user.subscription_tier === tier.id)}
              className={`w-full py-3 rounded font-semibold transition ${
                user && user.subscription_tier === tier.id
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  : tier.id === 'pro'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {user && user.subscription_tier === tier.id ? 'Current Plan' : loading ? 'Processing...' : 'Choose Plan'}
            </button>
          </div>
        ))}
      </div>

      <div className="text-center text-gray-400 text-sm">
        <p>All plans include a 14-day free trial. No credit card required.</p>
      </div>
    </div>
  );
}

export default Pricing;
