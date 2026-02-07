import React, { useState } from 'react';

export default function MyCart() {
const [formData, setFormData] = useState({                                                                                                                                                                                                                                                                                                                                                                                                                                     dx
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    country: 'United States',
    state: '',
    postalCode: '',
    cardNumber: '',
    cardName: '',
    expirationDate: '',
    securityCode: '',
    promoCode: '',
    marketingEmails: false,
    saveInfo: false,
    paymentMethod: 'card'
  });

    const [cartItems] = useState([
        {
        id: 1,
        name: 'Vintage Denim Jacket',
        seller: 'RetroFinds',
        variant: 'Blue / Medium',
        price: 45.00,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80'
        },
        {
        id: 2,
        name: 'Essential Cotton Shirt',
        seller: 'BasicsCo',
        variant: 'White / Large',
        price: 75.00,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80'
        }
    ]);

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = 12.00;
    const total = subtotal + tax;

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#101322] font-sans text-slate-900 dark:text-white antialiased transition-colors duration-200">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#151a2d]">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
                <div className="flex w-8 h-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                </div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">FashionMarket</h1>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Secure Checkout</span>
            </div>
            </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
            {/* Left Column: Forms */}
            <section className="lg:col-span-7">
                {/* Breadcrumbs */}
                <nav className="mb-8 flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
                <a className="hover:text-blue-600 transition-colors" href="#">Cart</a>
                <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                <a className="text-blue-600 font-bold" href="#">Information</a>
                <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                <span className="cursor-not-allowed">Shipping</span>
                <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                <span className="cursor-not-allowed">Payment</span>
                </nav>

                <form onSubmit={handleSubmit}>
                {/* Contact Information */}
                <div className="mb-10">
                    <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Contact Information</h2>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                        Already have an account? <a className="text-blue-600 hover:underline" href="#">Log in</a>
                    </span>
                    </div>
                    <div className="space-y-4">
                    <label className="block">
                        <span className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Email address</span>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        placeholder="you@example.com"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        />
                    </label>
                    <div className="flex items-center">
                        <input
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 dark:border-slate-600 dark:bg-slate-700"
                        id="marketing-check"
                        type="checkbox"
                        name="marketingEmails"
                        checked={formData.marketingEmails}
                        onChange={handleInputChange}
                        />
                        <label className="ml-2 block text-sm text-slate-600 dark:text-slate-300" htmlFor="marketing-check">
                        Email me with news and offers
                        </label>
                    </div>
                    </div>
                </div>

                {/* Shipping Address */}
                <div className="mb-10">
                    <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Shipping Address</h2>
                    <div className="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">First name</label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Last name</label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Address</label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        placeholder="Street address"
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">
                        Apartment, suite, etc. (optional)
                        </label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        type="text"
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">City</label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Country</label>
                        <select
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">State / Province</label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Postal code</label>
                        <input
                        className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        />
                    </div>
                    <div className="sm:col-span-2 pt-2">
                        <div className="flex items-center">
                        <input
                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 dark:border-slate-600 dark:bg-slate-700"
                            id="save-info"
                            type="checkbox"
                            name="saveInfo"
                            checked={formData.saveInfo}
                            onChange={handleInputChange}
                        />
                        <label className="ml-2 block text-sm text-slate-600 dark:text-slate-300" htmlFor="save-info">
                            Save this information for next time
                        </label>
                        </div>
                    </div>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="mb-10">
                    <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Payment</h2>
                    <div className="rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden">
                    {/* Credit Card Header */}
                    <di className="flex items-center justify-between bg-slate-50 dark:bg-[#1e2538] px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center">
                        <input
                            className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-600 dark:border-slate-600 dark:bg-slate-700"
                            id="pay-card"
                            name="paymentMethod"
                            type="radio"
                            value="card"
                            checked={formData.paymentMethod === 'card'}
                            onChange={handleInputChange}
                        />
                        <label className="ml-3 block text-sm font-medium text-slate-900 dark:text-white" htmlFor="pay-card">
                            Credit Card
                        </label>
                        </div>
                        <div className="flex gap-2 text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        </div>
                    </div>
                    {/* Credit Card Form */}
                    {formData.paymentMethod === 'card' && (
                        <div className="bg-white dark:bg-[#151a2d] p-4 sm:p-6 grid grid-cols-1 gap-y-4 sm:grid-cols-2 gap-x-4">
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Card number</label>
                            <div className="relative">
                            <input
                                className="w-full rounded-lg border-slate-300 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                                placeholder="0000 0000 0000 0000"
                                type="text"
                                name="cardNumber"
                                value={formData.cardNumber}
                                onChange={handleInputChange}
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Name on card</label>
                            <input
                            className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleInputChange}
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">
                            Expiration date (MM/YY)
                            </label>
                            <input
                            className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                            placeholder="MM / YY"
                            type="text"
                            name="expirationDate"
                            value={formData.expirationDate}
                            onChange={handleInputChange}
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-900 dark:text-white">Security code</label>
                            <div className="relative">
                            <input
                                className="w-full rounded-lg border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                                placeholder="CVC"
                                type="text"
                                name="securityCode"
                                value={formData.securityCode}
                                onChange={handleInputChange}
                            />
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            </div>
                        </div>
                        </div>
                    )}

                    {/* PayPal Header */}
                    <div className="flex items-center justify-between bg-slate-50 dark:bg-[#1e2538] px-4 py-3 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex items-center">
                        <input
                            className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-600 dark:border-slate-600 dark:bg-slate-700"
                            id="pay-paypal"
                            name="paymentMethod"
                            type="radio"
                            value="paypal"
                            checked={formData.paymentMethod === 'paypal'}
                            onChange={handleInputChange}
                        />
                        <label className="ml-3 block text-sm font-medium text-slate-900 dark:text-white" htmlFor="pay-paypal">
                            PayPal
                        </label>
                        </div>
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                    </div>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <a className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors" href="#">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Return to cart
                    </a>
                    <button
                    type="submit"
                    className="flex w-full items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 sm:w-auto"
                    >
                    Pay ${total.toFixed(2)}
                    </button>
                </div>
                </form>
            </section>

            {/* Right Column: Order Summary */}
            <section className="mt-12 lg:mt-0 lg:col-span-5">
                <div className="sticky top-24 rounded-2xl bg-white dark:bg-[#151a2d] p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Order Summary</h2>

                {/* Cart Items */}
                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                    {cartItems.map((item) => (
                    <div key={item.id} className="flex items-start gap-4">
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100 border border-slate-200 dark:border-slate-700">
                        <img className="h-full w-full object-cover" src={item.image} alt={item.name} />
                        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-xs font-bold text-white ring-2 ring-white dark:ring-[#151a2d]">
                            {item.quantity}
                        </span>
                        </div>
                        <div className="flex flex-1 flex-col">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Sold by: <span className="text-blue-600 font-medium">{item.seller}</span>
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{item.variant}</p>
                        </div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">${item.price.toFixed(2)}</p>
                    </div>
                    ))}
                </div>

                {/* Promo Code  */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex gap-2">
                    <input
                        className="block w-full rounded-lg border-slate-300 bg-white px-4 py-2.5 text-sm placeholder-slate-400 focus:border-blue-600 focus:ring-blue-600 dark:border-slate-700 dark:bg-[#1a2035] dark:text-white"
                        placeholder="Gift card or discount code"
                        type="text"
                        name="promoCode"
                        value={formData.promoCode}
                        onChange={handleInputChange}
                    />
                    <button
                        className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 transition-colors"
                        type="button"
                    >
                        Apply
                    </button>
                    </div>
                </div>

                {/* Calculations */}
                <div className="mt-6 space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
                    <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                    <p>Subtotal</p>
                    <p className="font-medium text-slate-900 dark:text-white">${subtotal.toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                    <p>Shipping</p>
                    <p className="font-medium text-slate-900 dark:text-white">Calculated next step</p>
                    </div>
                    <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                    <p>Tax</p>
                    <p className="font-medium text-slate-900 dark:text-white">${tax.toFixed(2)}</p>
                    </div>
                </div>

                {/* Total and Secure Payment */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6">
                    <p className="text-base font-medium text-slate-900 dark:text-white">Total</p>
                    <div className="flex items-baseline gap-2">
                    <span className="text-xs text-slate-500 dark:text-slate-400">USD</span>
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">${total.toFixed(2)}</span>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Secure SSL Encryption</span>
                </div>
                </div>
            </section>
            </div>
        </main>
        </div>
    );
}