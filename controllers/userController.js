const express = require("express");

exports.getUsers = (req, res) => {
    res.status(500).json({
        status: "Error",
        message: "No Users found"
    })
}

exports.createUser = (req, res) => {
    res.status(500).json({
        status: "Error",
        message: "No Users found"
    })
}