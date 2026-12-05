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

exports.getTours = async (req, res) => {
    try{
        const tours = await TourModel.find()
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

