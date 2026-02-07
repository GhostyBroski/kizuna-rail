import { getCompleteRouteDetails } from '../../models/model.js';

export default async (req, res) => {
    const { routeId } = req.params;

    const details = await getCompleteRouteDetails(routeId);

    if (!details) {
        return res.status(404).send('Route not found');
    }

    res.render('routes/details', { 
        title: 'Route Details',
        details
    });
};