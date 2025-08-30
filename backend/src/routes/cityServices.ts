import { Router } from 'express';
import CityService from '../models/CityService';

const router = Router();

router.get('/:category', async (req, res) => {
    try {
        const services = await CityService.find({ category: req.params.category, isActive: true });
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
