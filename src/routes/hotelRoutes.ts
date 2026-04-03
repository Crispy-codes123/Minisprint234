import { Router } from 'express';
import {getAllHotels, getHotelByName,getReviewsByName, createHotel, updateHotel, deleteHotel, bestOffer} from '../controllers/hotelController';
import { authenticate } from '../middleware/auth';

const router= Router();


router.get('/', getAllHotels);
router.get('/best-offers/:iataCode', bestOffer);
router.get('/:name', getHotelByName);
router.get('/:name/reviews', getReviewsByName);

router.post('/', authenticate, createHotel);
router.put('/:id', authenticate, updateHotel);
router.delete('/:id', authenticate, deleteHotel);

export default router;