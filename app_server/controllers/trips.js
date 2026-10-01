const request = require('request');

const apiOptions = {
    server: 'http://localhost:3000'
};


const tripsList = (req, res) => {

    const path = '/api/trips';

    const requestOptions = {
        url: apiOptions.server + path,
        method: 'GET',
        json: {}
    };

    request(requestOptions, (err, response, body) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (response.statusCode !== 200) {
            return res.status(response.statusCode).send(body);
        }

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: body
        });
    });


};


module.exports = {
    tripsList
};