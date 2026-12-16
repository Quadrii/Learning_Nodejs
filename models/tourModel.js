const mongoose = require('mongoose');
const slugify = require('slugify');

const DB = process.env.MONGODB_URI
mongoose.connect(DB).then( connection => {
    console.log( connection );
    console.log('Connected to DB successfully!');
})
const tourSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A tour must have a name'],
        unique: true,
        trim: true,
        maxLength: [40, 'Tour name cannot be more than 40 characters'],
        minLength: [10, 'Tour name cannot be less than 9 characters'],
    },
    duration: {
        type: Number,
        required: [true, 'A tour must have a duration'],
    },
    description: {
        type: String,
        trim: true,
    },
    maxGroupSize:{
        type: Number,
        required: [true, 'A tour must have a group size'],
    },
    difficulty: {
        type: String,
        required: [true, 'A tour must have a difficulty'],
        enum: {
            values:['easy', 'medium', 'difficulty'],
            message: 'difficulty is eather easy, medium or difficult'
        }
    },
    ratingsAverage:{
        type: Number,
        default: 4.5,
        min:[1, 'Rating must be above 1.0'],
        max: [5, 'Rating must be below 5.0']
    },
    ratingsQuantity:{
        type: Number,
        default: 0,
    },
    price: {
        type: Number,
        required: [true, 'A tour must have a price'],
    },
    priceDiscount: Number,
    summary:{
        type: String,
        trim: true,
        required: [true, 'A tour must have a description'],
    },
    slug: String,
    rating: {
        type: Number,
        default: 4.5,
    },
    imageCover:{
        type: String,
        required: [true, 'A tour must have a cover image'],
    },
    images: [String],
    createdAt: {
        type: Date,
        default: Date.now(),
        select:false
    },
    startDates:[Date],
    secretTour:{
        type: Boolean,
        default: false
    }
}, {
    toJSON: {virtuals: true},
    toObject: {virtuals: true},
})

tourSchema.virtual('durationWeeks').get(function(){
    return this.duration / 7;
})
tourSchema.pre('save', function (next) {
    this.slug = slugify(this.name, {lower: true})
    next
})

tourSchema.pre(/^find/, function (next){
    this.find({secretTour: {$ne: true}});
    next
})

tourSchema.pre('aggregate', function (next) {
    this.pipeline().unshift({$match: {secretTour: {$ne: true}}})
    next
})

// tourSchema.post('save', function (doc, next) {
//     doc.slug = slugify(doc.slug);
//     console.log(doc);
// })
const Tour = mongoose.model('Tour', tourSchema);



module.exports = Tour;
