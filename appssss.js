// const fs = require('fs');
// const express = require('express');
// const app = express();
// app.use(express.json());
//
// const tours = JSON.parse(fs.readFileSync(`${__dirname}/dev_data/data/tours.json`, 'utf-8'));
// const getTours = (req, res) => {
//     res.status(200).json({
//         status: "success",
//         results: tours.length,
//         tours: tours,
//     });
// }
// const getTour = (req, res) => {
//     const id = req.params.id * 1;
//     const tour = tours.find((tour) => tour.id === id);
//
//     if(id > tours.length) {
//         return res.status(404).json({status: "fail", message: 'tour not found'});
//     }
//     res.status(200).json({
//         status: "success",
//         tour,
//     });
// }
// const createTour = (req, res) => {
//     const newID = tours[tours.length - 1].id + 1;
//     const newTour = Object.assign({id: newID}, req.body );
//     tours.push(newTour);
//     fs.writeFile(`${__dirname}/dev_data/data/tours.json`, JSON.stringify(tours), (err) => {
//         if (err) {
//             res.status(500).json({message: err});
//         }
//         res.status(201).json({
//             status: "success",
//             data: {
//                 tour: newTour
//             }
//         })
//     })
// }
// const updateTour = (req, res) => {
//     const id = req.params.id * 1;
//     if(id > tours.length - 1) {
//         res.status(404).json({status: "fail", message: 'tour not found'});
//     }
//     res.status(200).json({
//         status: "success",
//         message: "Tour updated successfully"
//     })
// }
//
// const deleteTour = (req, res) => {
//     const id = req.params.id * 1;
//     if(id > tours.length - 1) {
//         res.status(404).json({status: "fail", message: 'tour not found'});
//     }
//     res.status(204).json({
//         status: "success",
//         message: null
//     })
// }
//
// const getUsers = (req, res) => {
//     res.status(500).json({
//         status: "Error",
//         message: "No Users found"
//     })
// }
//
// const getUser = (req, res) => {
//     res.status(500).json({
//         status: "Error",
//         message: "No Users found"
//     })
// }
//
// const createUser = (req, res) => {
//     res.status(500).json({
//         status: "Error",
//         message: "No Users found"
//     })
// }
//
// const updateUser = (req, res) => {
//     res.status(500).json({
//         status: "Error",
//         message: "No Users found"
//     })
// }
//
// const deleteUser = (req, res) => {
//     res.status(500).json({
//         status: "Error",
//         message: "No Users found"
//     })
// }
//
// app.get('/api/v1/tours', getTours)
//
// app.get('/api/v1/tours/:id', getTour)
//
// app.post('/api/v1/tours', createTour)
//
// app.patch('/api/v1/tours/:id', updateTour)
//
// app.delete('/api/v1/tours/:id', deleteTour)
//
// app.get('/api/v1/users', getUsers)
//
// app.post('/api/v1/users', createUser)
//
// app.get('/api/v1/users/:id', getUser)
// app.patch('/api/v1/users/:id', updateUser)
// app.delete('api/v1/users/:id', deleteUser)
//
// const port =  3000;
//
// app.listen(port, () => {
//     console.log('app listening on port: ' + port);
// })
