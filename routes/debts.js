import express from 'express';
import Debt from '../models/Debt.js';

const router = express.Router();

// GET /api/debts - Get all debts (with optional user filter)
router.get('/', async (req, res, next) => {
    try {
        const { userId } = req.query;
        const filter = userId ? { userId } : {};
        
        const debts = await Debt.find(filter)
            .populate('userId', 'firstName lastName email')
            .select('-__v');
            
        res.json({
            success: true,
            count: debts.length,
            data: debts
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/debts/:id - Get single debt
router.get('/:id', async (req, res, next) => {
    try {
        const debt = await Debt.findById(req.params.id)
            .populate('userId', 'firstName lastName email')
            .select('-__v');
        
        if (!debt) {
            return res.status(404).json({
                success: false,
                message: 'Debt not found'
            });
        }

        res.json({
            success: true,
            data: debt
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/debts - Create new debt
router.post('/', async (req, res, next) => {
    try {
        const debt = await Debt.create(req.body);
        const populatedDebt = await Debt.findById(debt._id)
            .populate('userId', 'firstName lastName email');
            
        res.status(201).json({
            success: true,
            data: populatedDebt
        });
    } catch (error) {
        next(error);
    }
});

// PUT /api/debts/:id - Update debt
router.put('/:id', async (req, res, next) => {
    try {
        const debt = await Debt.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).populate('userId', 'firstName lastName email').select('-__v');

        if (!debt) {
            return res.status(404).json({
                success: false,
                message: 'Debt not found'
            });
        }

        res.json({
            success: true,
            data: debt
        });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/debts/:id - Delete debt
router.delete('/:id', async (req, res, next) => {
    try {
        const debt = await Debt.findByIdAndDelete(req.params.id);

        if (!debt) {
            return res.status(404).json({
                success: false,
                message: 'Debt not found'
            });
        }

        res.json({
            success: true,
            message: 'Debt deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

export default router;