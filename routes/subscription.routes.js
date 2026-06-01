import{Router} from 'express';

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {res.send({message: 'GET All Subscriptions'}); });
subscriptionRouter.get('/:id', (req, res) => {res.send({message: 'GET Subscription by ID'}); });
subscriptionRouter.post('/', (req, res) => {res.send({message: 'CREATE new Subscription'}); });
subscriptionRouter.put('/:id', (req, res) => {res.send({message: 'UPDATE Subscription'}); });
subscriptionRouter.delete('/:id', (req, res) => {res.send({message: 'DELETE Subscription'}); });

subscriptionRouter.get('/users/:id', (req, res) => {res.send({message: 'GET all user subscriptions'}); });
subscriptionRouter.put('/:id/cancel', (req, res) => {res.send({message: 'PUT Cancel Subscription'}); });
subscriptionRouter.get('/:id/upcoming-renewals', (req, res) => {res.send({message: 'GET Upcoming Renewals'}); });

export default subscriptionRouter;