const TourModel = require("./../models/tourModel");
const APIFeatures = require("../utils/apiFeatures");

// const tours = JSON.parse(fs.readFileSync(`${__dirname}/../dev_data/data/tours.json`, 'utf-8'));

exports.createTour = async (req, res) => {
    // const newTour = new TourModel(req.body);
    // newTour.save();
    try {
        if (!req.body.name || !req.body.price) {
            return res.status(400).json({status: 'fail', message: 'Missing required fields'});
        }

        const newTour = await TourModel.create(req.body);

        res.status(201).json({
            status: 'success',
            data: {tour: newTour}
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }

}

exports.aliasTopTours = async (req, res, next) => {
    const query = new URLSearchParams();

    // Set your alias parameters
    query.set('limit', '5');
    query.set('sort', '-ratingsAverage,price');
    query.set('fields', 'name,price,ratingsAverage,summary,difficulty');

    // Overwrite req.url to force Express to re-parse req.query
    req.url = `${req.path}?${query.toString()}`;

    next();
}


exports.getTours = async (req, res) => {
    try {
        // Execute features chain
        const features = new APIFeatures(TourModel.find(), req.query)
            .filter()
            .sort()
            .limitFields()
            .paginate();

        const tours = await features.query;

        // Send response
        res.status(200).json({
            status: 'success',
            results: tours.length,
            data: {
                tours
            }
        });
    } catch (err) {
        res.status(404).json({
            status: 'fail',
            message: err.message
        });
    }
};

exports.getTourStats = async (req, res) => {
    try {
        const stats = await TourModel.aggregate([{
            $match: {ratingsAverage: {$gte: 4.5}}
        },
            {
                $group: {
                    _id: '$difficulty',
                    numOfRatings: {$sum: '$ratingsQuantity'},
                    numOfTours: {$sum: 1},
                    avgRating: {$avg: '$ratingsAverage'},
                    avgPrice: {$avg: '$price'},
                    minPrice: {$min: '$price'},
                    maxPrice: {$max: '$price'},
                }
            },
            {
                $sort: {avgPrice: 1}
            },
            // {
            //     $match: {_id: {$ne: 'easy'}}
            // }
        ])
        res.status(200).json({
            status: 'success',
            data: {
                stats
            }
        });
    }catch (err) {
        res.status(404).json({
            status: 'fail',
            message: err.message
        });
    }
}

exports.getMonthlyPlan = async (req, res) => {
    try{
        const year = req.params.year * 1

        const plan = await TourModel.aggregate([
            {
                $unwind: '$startDates'
            },

            {
                $match: {
                    startDates: {
                        $gte: new Date(`${year}-01-01`),
                        $lt: new Date(`${year}-12-31`),
                    },
                }
            },
            {
                $group: {
                    _id: {$month: '$startDates'},
                    numOfTours: {$sum: 1},
                    tours:{$push: '$name'},
                }
            },
            {
                $addFields: {month: '$_id'}
            },
            {
                $project: {_id: 0}
            },
            {
                $sort: {numOfTourStart: -1}
            }
        ])
        res.status(200).json({
            status: 'success',
            data: {
                plan
            }
        });
    }catch(err){
        res.status(500).json({
            status: 'fail',
            message: err.message
        });
    }
}

exports.getTour = async (req, res) => {
    try{
        const tour = await TourModel.findById(req.params.id)
        // tour.findOne({_id: req.params.id})
        res.status(200).json({
            status: 'success',
            data: tour
        })
    }catch (err){
        return res.status(404).json({
            status: 'fail',
            message: err
        })
    }
}

exports.updateTour = async (req, res) => {
    try{
        const tourUpdate = await TourModel.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        })
        res.status(200).json({
            status: 'success',
            data: {
                tour: tourUpdate
            }
        })
    }catch (err){
        res.status(400).json({status: 'fail', message: 'Missing required fields'});
    }
}

exports.deleteTour = async (req, res) => {
    try{
         await TourModel.findByIdAndDelete(req.params.id)
        res.status(204).json({
            status: 'success',
            message: 'Tour has been deleted successfully'
        })
    }catch (err){
        return res.status(404).json({
            status: 'fail',
            message: err
        })
    }

}

