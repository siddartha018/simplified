'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const BillingPage = () => {
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    address1: '',
    address2: '',
    country: '',
    town: '',
    state: '',
    zipCode: '',
  });

  // Cart state
  const [subTotal, setSubTotal] = useState(1000.00);
  const [discount, setDiscount] = useState(0);
  const [gst, setGst] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [couponCode, setCouponCode] = useState('');
  const [scholarshipCode, setScholarshipCode] = useState('');
  const [appliedCode, setAppliedCode] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Valid codes
  const validCodes = {
    scholarships: {
      'SCHOLAR50': 50,
      'MERIT100': 100,
      'ACADEMIC25': 25
    },
    coupons: {
      'SAVE10': 10,
      'SPECIAL20': 20,
      'WELCOME15': 15
    }
  };

  // Calculate totals
  useEffect(() => {
    const gstRate = 0.18;
    const calculatedGst = (subTotal - discount) * gstRate;
    setGst(calculatedGst);
    setGrandTotal(subTotal - discount + calculatedGst);
  }, [subTotal, discount]);

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const applyCode = (code, type) => {
    if (appliedCode) {
      showMessage('A code has already been applied', 'error');
      return;
    }

    const discountAmount = validCodes[type][code];
    if (discountAmount) {
      setDiscount(discountAmount);
      setAppliedCode({ code, type, amount: discountAmount });
      showMessage(`${type === 'scholarships' ? 'Scholarship' : 'Coupon'} discount of $${discountAmount} applied!`, 'success');
    } else {
      showMessage(`Invalid ${type === 'scholarships' ? 'scholarship' : 'coupon'} code`, 'error');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!acceptedTerms) {
      showMessage('Please accept the Terms & Conditions', 'error');
      return;
    }
    if (!paymentMethod) {
      showMessage('Please select a payment method', 'error');
      return;
    }
    // Handle form submission
    console.log('Form submitted:', { formData, paymentMethod, grandTotal });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 font-sans">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Billing Address */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Billing Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">First Name*</label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="First Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name*</label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Last Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Address*</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Email Address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone No*</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Phone number"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">Company Name</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Company Name"
            />
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Address*</label>
              <input
                type="text"
                name="address1"
                required
                value={formData.address1}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Address line 1"
              />
            </div>
            <input
              type="text"
              name="address2"
              value={formData.address2}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Address line 2"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1">Country*</label>
              <select
                name="country"
                required
                value={formData.country}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Country</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="CA">Canada</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Town/City*</label>
              <input
                type="text"
                name="town"
                required
                value={formData.town}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Town/City"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">State*</label>
              <select
                name="state"
                required
                value={formData.state}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select State</option>
                <option value="NY">New York</option>
                <option value="CA">California</option>
                <option value="TX">Texas</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Zip Code*</label>
              <input
                type="text"
                name="zipCode"
                required
                value={formData.zipCode}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Zip Code"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Cart Summary and Payment */}
        <div className="space-y-6">
          {/* Discount Code Section */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">Discount Coupon Code</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Coupon Code"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={appliedCode !== null}
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => applyCode(couponCode, 'coupons')}
                className={`px-6 py-2 text-white rounded-lg font-medium ${
                  appliedCode ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                }`}
                disabled={appliedCode !== null}
              >
                Apply Code →
              </motion.button>
            </div>
          </div>

          {/* Scholarship Code Section */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">Scholarship Coupon Code</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={scholarshipCode}
                onChange={(e) => setScholarshipCode(e.target.value.toUpperCase())}
                placeholder="Scholarship Code"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={appliedCode !== null}
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => applyCode(scholarshipCode, 'scholarships')}
                className={`px-6 py-2 text-white rounded-lg font-medium ${
                  appliedCode ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                }`}
                disabled={appliedCode !== null}
              >
                Apply Code →
              </motion.button>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">Cart Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Sub Total</span>
                <span>${subTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Scholarship/Coupon Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST</span>
                <span>${gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t">
                <span>Grand Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">Payment Method</h3>
            <div className="space-y-3">
              {['Check Payment', 'Direct Bank Transfer', 'Cash On Delivery', 'Paypal', 'Payoneer'].map((method) => (
                <label key={method} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="form-radio text-blue-500"
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Terms and Place Order */}
          <div className="space-y-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="form-checkbox text-blue-500"
              />
              <span>I&apos;ve Read and Accept The Terms & Conditions</span>
            </label>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium"
            >
              Place Order →
            </motion.button>
          </div>
        </div>
      </form>

      {/* Message Toast */}
      <AnimatePresence>
        {message.text && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-4 right-4 p-4 rounded-lg shadow-lg flex items-center gap-2 ${
              message.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}
          >
            <AlertCircle className="w-5 h-5" />
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BillingPage;