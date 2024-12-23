'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';

const CartSummary = () => {
  const [subTotal, setSubTotal] = useState(1000.00);
  const [discount, setDiscount] = useState(0);
  const [gst, setGst] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [scholarshipCode, setScholarshipCode] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [appliedCode, setAppliedCode] = useState(null);

  // Sample valid codes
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

  // Calculate GST and grand total
  useEffect(() => {
    const gstRate = 0.18; // 18% GST
    const calculatedGst = (subTotal - discount) * gstRate;
    setGst(calculatedGst);
    setGrandTotal(subTotal - discount + calculatedGst);
  }, [subTotal, discount]);

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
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

  const removeAppliedCode = () => {
    setDiscount(0);
    setAppliedCode(null);
    setScholarshipCode('');
    setCouponCode('');
    showMessage('Code removed', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <div className="grid md:grid-cols-2 gap-8 h-full ">
        {/* Left Column - Coupon Inputs */}
        <div className="space-y-6 h-full flex flex-col justify-between bg-gray-50 p-6 rounded-xl">
          {/* Scholarship Code Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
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
            </motion.div>

            {/* Discount Code Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <h3 className="text-xl font-semibold mb-4 mt-20">Discount Coupon Code</h3>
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
            </motion.div>
          </div>

          {/* Applied Code Display */}
          {appliedCode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-green-100 p-4 rounded-xl flex justify-between items-center mt-auto"
            >
              <div>
                <p className="font-semibold text-green-800">
                  {appliedCode.type === 'scholarships' ? 'Scholarship' : 'Coupon'} Applied:
                </p>
                <p className="text-green-700">{appliedCode.code} (-${appliedCode.amount})</p>
              </div>
              <button
                onClick={removeAppliedCode}
                className="text-green-800 hover:text-green-900"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Right Column - Cart Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-xl shadow-sm h-full flex flex-col justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold mb-6">Cart Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Sub Total</span>
                <span className="font-medium">${subTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Scholarship/Coupon Discount</span>
                <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">GST</span>
                <span className="font-medium">${gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 border-t border-gray-200">
                <span className="font-semibold">Grand Total</span>
                <span className="font-bold">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium"
            onClick={() => window.location.href = '/pages/checkout'}
          >
            Place Order →
          </motion.button>
        </motion.div>
      </div>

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

export default CartSummary;