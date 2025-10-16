import mongoose from 'mongoose';

const debtSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    creditorName: {
        type: String,
        required: [true, 'Creditor name is required'],
        trim: true,
        maxlength: [100, 'Creditor name cannot exceed 100 characters']
    },
    debtType: {
        type: String,
        required: [true, 'Debt type is required'],
        enum: {
            values: ['credit_card', 'student_loan', 'mortgage', 'personal_loan', 'auto_loan', 'other'],
            message: 'Invalid debt type'
        }
    },
    originalAmount: {
        type: Number,
        required: [true, 'Original amount is required'],
        min: [0.01, 'Original amount must be greater than 0']
    },
    currentBalance: {
        type: Number,
        required: [true, 'Current balance is required'],
        min: [0, 'Current balance cannot be negative']
    },
    interestRate: {
        type: Number,
        required: [true, 'Interest rate is required'],
        min: [0, 'Interest rate cannot be negative'],
        max: [100, 'Interest rate cannot exceed 100%']
    },
    minimumPayment: {
        type: Number,
        required: [true, 'Minimum payment is required'],
        min: [0, 'Minimum payment cannot be negative']
    },
    dueDate: {
        type: Date,
        required: [true, 'Due date is required']
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Virtual for debt progress
debtSchema.virtual('paymentProgress').get(function() {
    if (this.originalAmount <= 0) return 0;
    const paidAmount = this.originalAmount - this.currentBalance;
    return Math.round((paidAmount / this.originalAmount) * 100);
});

debtSchema.set('toJSON', { virtuals: true });

export default mongoose.model('Debt', debtSchema);