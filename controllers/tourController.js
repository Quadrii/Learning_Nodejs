const express = require("express");
const fs = require('fs');

const tours = JSON.parse(fs.readFileSync(`${__dirname}/../dev_data/data/tours.json`, 'utf-8'));

exports.checkId = (req, res, next, val) => {
    if (req.params.id * 1 > tours.length) {
        return res.status(400).json({
            status: 'error',
            error: 'Invalid ID.',
        })

    }
    next()
}

exports.checkBody = (req, res, next) => {
    if(!req.body.name || !req.body.price){
        return res.status(500).json({
            status: 'error',
            message: 'Tour must contain name and price',
        })
    }
    next()
}

exports.getTours = (req, res) => {
    res.status(200).json({
        status: "success",
        results: tours.length,
        tours: tours,
    });
}
exports.getTour = (req, res) => {
    const id = req.params.id * 1;
    const tour = tours.find((tour) => tour.id === id);

    res.status(200).json({
        status: "success",
        tour,
    });
}
exports.createTour = (req, res) => {
    const newID = tours[tours.length - 1].id + 1;
    const newTour = Object.assign({id: newID}, req.body );
    tours.push(newTour);
    fs.writeFile(`${__dirname}/../dev_data/data/tours.json`, JSON.stringify(tours), (err) => {
        if (err) {
            res.status(500).json({message: err});
        }
        res.status(201).json({
            status: "success",
            data: {
                tour: newTour
            }
        })
    })
}

exports.updateTour = (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Tour updated successfully"
    })
}

exports.deleteTour = (req, res) => {
    res.status(204).json({
        status: "success",
        message: null
    })
}