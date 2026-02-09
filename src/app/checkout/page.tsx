'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
    ChevronRight,
    MapPin,
    CreditCard,
    CheckCircle2,
    ArrowLeft,
    Phone,
    User,
    Mail,
    Clock
} from 'lucide-react';
import styles from './checkout.module.css';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useCartStore } from '@/store/useCartStore';
import { useUserStore } from '@/store/useUserStore';

const CheckoutPage = () => {
    const router = useRouter();
    const { items, getTotal, clearCart } = useCartStore();
    const { user } = useUserStore();
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);

    const subtotal = getTotal();
    const deliveryFee = 2.50;
    const total = subtotal + deliveryFee;

    const [formData, setFormData] = useState({
        name: user?.displayName || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        zip: '',
        cardName: user?.displayName || '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    React.useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: prev.name || user.displayName || '',
                email: prev.email || user.email || '',
                cardName: prev.cardName || user.displayName || ''
            }));
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsProcessing(false);
        setStep(3); // Success step
    };

    if (items.length === 0 && step !== 3) {
        router.push('/cart');
        return null;
    }

    return (
        <div className={`${styles.page} container`}>
            {step < 3 && (
                <div className={styles.stepper}>
                    <div className={`${styles.step} ${step >= 1 ? styles.activeStep : ''}`}>
                        <div className={styles.stepNum}>1</div>
                        <span>Delivery</span>
                    </div>
                    <div className={styles.stepLine} />
                    <div className={`${styles.step} ${step >= 2 ? styles.activeStep : ''}`}>
                        <div className={styles.stepNum}>2</div>
                        <span>Payment</span>
                    </div>
                </div>
            )}

            <div className={styles.layout}>
                <div className={styles.main}>
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <h2 className={styles.sectionTitle}>Delivery Details</h2>
                                <form className={styles.formGrid}>
                                    <Input
                                        label="Full Name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        icon={<User size={18} />}
                                        required
                                    />
                                    <Input
                                        label="Email Address"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        icon={<Mail size={18} />}
                                        required
                                    />
                                    <Input
                                        label="Phone Number"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        icon={<Phone size={18} />}
                                        required
                                    />
                                    <div className={styles.fullWidth}>
                                        <Input
                                            label="Full Delivery Address"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            icon={<MapPin size={18} />}
                                            required
                                        />
                                    </div>
                                    <Input
                                        label="City"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <Input
                                        label="ZIP Code"
                                        name="zip"
                                        value={formData.zip}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </form>
                                <div className={styles.actions}>
                                    <Button variant="primary" size="large" onClick={nextStep}>
                                        <span>Continue to Payment</span>
                                        <ChevronRight size={20} />
                                    </Button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <button className={styles.backBtn} onClick={prevStep}>
                                    <ArrowLeft size={16} />
                                    <span>Back to Delivery</span>
                                </button>
                                <h2 className={styles.sectionTitle}>Payment Method</h2>
                                <div className={styles.cardPreview}>
                                    <CreditCard size={40} />
                                    <div className={styles.cardInfo}>
                                        <p>Secure Credit Card Payment</p>
                                        <span>Your payment is encrypted and secure.</span>
                                    </div>
                                </div>
                                <form className={styles.formGrid} onSubmit={handleSubmit}>
                                    <div className={styles.fullWidth}>
                                        <Input
                                            label="Name on Card"
                                            name="cardName"
                                            value={formData.cardName}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.fullWidth}>
                                        <Input
                                            label="Card Number"
                                            name="cardNumber"
                                            placeholder="0000 0000 0000 0000"
                                            value={formData.cardNumber}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <Input
                                        label="Expiry Date"
                                        name="expiry"
                                        placeholder="MM/YY"
                                        value={formData.expiry}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <Input
                                        label="CVV"
                                        name="cvv"
                                        placeholder="***"
                                        value={formData.cvv}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <div className={styles.fullWidth} style={{ marginTop: '20px' }}>
                                        <Button
                                            variant="primary"
                                            size="large"
                                            fullWidth
                                            type="submit"
                                            disabled={isProcessing}
                                        >
                                            {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                                        </Button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                className={styles.success}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <div className={styles.successIcon}>
                                    <CheckCircle2 size={80} color="var(--primary)" />
                                </div>
                                <h1>Order Confirmed!</h1>
                                <p>Thank you for your order, {formData.name}. Your food is being prepared and will be delivered shortly.</p>

                                <div className={styles.orderEstimate}>
                                    <Clock size={20} />
                                    <span>Estimated Delivery: 25 - 35 mins</span>
                                </div>

                                <div className={styles.successActions}>
                                    <Button variant="primary" onClick={() => { clearCart(); router.push('/'); }}>
                                        Back to Home
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {step < 3 && (
                    <aside className={styles.aside}>
                        <div className={styles.summaryCard}>
                            <h3 className={styles.summaryTitle}>Your Order</h3>
                            <div className={styles.summaryItems}>
                                {items.map((item) => (
                                    <div key={item.uniqueId} className={styles.summaryItem}>
                                        <div className={styles.summaryItemInfo}>
                                            <span className={styles.summaryItemName}>{item.name} x {item.quantity}</span>
                                            <span className={styles.summaryItemCustoms}>{item.customizations?.size}</span>
                                        </div>
                                        <span className={styles.summaryItemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.summaryTotals}>
                                <div className={styles.summaryRow}>
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className={styles.summaryRow}>
                                    <span>Delivery Fee</span>
                                    <span>${deliveryFee.toFixed(2)}</span>
                                </div>
                                <div className={`${styles.summaryRow} ${styles.grandTotal}`}>
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
};

export default CheckoutPage;
