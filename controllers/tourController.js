const TourModel = require("./../models/tourModel");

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
            message: err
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
    try{
        console.log(req.query);
        const queryObj = {...req.query};
        const excludedFields = ['page', 'limit', 'sort', 'fields'];
        excludedFields.forEach(el => delete queryObj[el]);

        // const tours = await TourModel.find().where('duration').equals(5).where('difficulty').equals('easy')
        let queryStr = JSON.stringify(queryObj)
            queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
        console.log(queryStr);

        let  query =  TourModel.find(JSON.parse(queryStr))
        if(req.query.sort){
            const sortBy = req.query.sort.split(',').join(' ')
            query = query.sort(sortBy);
        }else{
            query = query.sort('-createdAt')
        }
        if(req.query.fields){
            const fields = req.query.fields.split(',').join(' ')
            query = query.select(fields);
        }else{
            query = query.select('-__v');
        }
        const page = req.query.page * 1 || 1
        const limit = req.query.limit * 1 || 100
        const skip = (page - 1) * limit
        query = query.skip(skip).limit(limit)
        if(req.query.page){
            let numOfTours = await TourModel.countDocuments()
            if(skip >= numOfTours){
                throw new Error(`Tour ${numOfTours} not found.`)
            }
        }
        const tours = await query
        res.status(200).json({
            status: 'success',
            results: tours.length,
            data: {tours}
        })
            }catch (err){
        return res.status(404).json({
            status: 'fail',
            message: err
        })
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

